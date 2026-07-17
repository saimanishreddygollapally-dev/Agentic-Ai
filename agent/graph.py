from dotenv import load_dotenv
from langchain_core.globals import set_verbose, set_debug
from langchain_groq.chat_models import ChatGroq
from langgraph.constants import END
from langgraph.graph import StateGraph
from langgraph.prebuilt import create_react_agent

from agent.prompts import *
from agent.states import *
from agent.tools import write_file, read_file, get_current_directory, list_file, append_file

_ = load_dotenv()

set_debug(False)
set_verbose(False)

llm = ChatGroq(model="openai/gpt-oss-120b")
coder_tools = [read_file, write_file, list_file, get_current_directory, append_file]
react_agent = create_react_agent(llm, coder_tools)

def planner_agent(state: dict) -> dict:
    """Converts user prompt into a structured Plan."""
    user_prompt = state["user_prompt"]
    resp = llm.with_structured_output(Plan).invoke(
        planner_prompt(user_prompt)
    )
    if resp is None:
        raise ValueError("Planner did not return a valid response.")
    return {**state,"plan": resp}

def architect_agent(state: dict) -> dict:
    """Creates TaskPlan from Plan."""
    plan: Plan = state["plan"]
    resp = llm.with_structured_output(TaskPlan).invoke(
      architect_prompt(plan=plan.model_dump_json())
    )
    if resp is None:
        raise ValueError("Planner did not return a valid response.")

    resp.plan = plan
    return {**state, "task_plan": resp}

def coder_agent(state: dict) -> dict:
    """LangGraph tool-using coder agent."""
    coder_state: CoderState = state.get("coder_state")
    if coder_state is None:
        coder_state = CoderState(task_plan=state["task_plan"], current_step_idx=0)
    if coder_state.mode == "GENERATE":
        steps = coder_state.task_plan.implementation_steps
        if coder_state.current_step_idx >= len(steps):
            return {**state,"coder_state": coder_state, "status": "DONE"}

        current_task = steps[coder_state.current_step_idx]

        system_prompt = coder_system_prompt()
        user_prompt = (
            f"Task: {current_task.task_description}\n"
            f"File: {current_task.filepath}\n"
            "Use append_file only when adding new code. Otherwise use write_file."
        )
        react_agent.invoke(
                {
                    "messages": [
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_prompt},
                    ]
                }
            )

        coder_state.current_step_idx += 1
    else :
        for task in coder_state.fix_tasks:

            existing_content = read_file.run(task.filepath)
            current_step = next(
                step
                for step in coder_state.task_plan.implementation_steps
                if step.filepath == task.filepath
                )

            react_agent.invoke(
                {
                    "messages": [
                        {
                            "role": "system",
                            "content": coder_system_prompt()
                        },
                        {
                            "role": "user",
                            "content": coder_fix_prompt(
                                task_description=current_step.task_description,
                                filepath=task.filepath,
                                issue=task.issue,
                                suggestion=task.suggestion,
                                existing_content=existing_content
)
                        }
                    ]
                }
            )
        coder_state.mode = "GENERATE"
        coder_state.fix_tasks = []
        coder_state.current_step_idx = 0
        return {**state,"coder_state": coder_state, 
            "status": "DONE"}
    return {**state,"coder_state": coder_state}


def reviewer_agent(state: dict) -> dict:
    coder_state = state["coder_state"]
    task_plan = coder_state.task_plan
    project = {}
    seen = set()

    for step in task_plan.implementation_steps:
        if step.filepath not in seen:
            content = read_file.run(step.filepath)
            seen.add(step.filepath)
            project[step.filepath] = content[:3000]

    review = llm.with_structured_output(ReviewResult).invoke(
        reviewer_prompt(
            user_prompt=state.get("user_prompt", ""),
            plan=state["plan"].model_dump_json(),
            task_plan=task_plan.model_dump_json(),
            project=project
        )
    )
    if review.status == "FAIL":
        coder_state.mode = "FIX"
        coder_state.fix_tasks = review.fix_tasks
        coder_state.retry_count += 1
    else: coder_state.retry_count = 0
    return {**state,
        "review": review,
        "coder_state": coder_state
}

def review_router(state):
    MAX_RETRIES = 3
    if state["review"].status == "PASS":
        return "END"
    if state["coder_state"].retry_count >= MAX_RETRIES:
        return "END"
    return "coder"

graph = StateGraph(dict)

graph.add_node("planner", planner_agent)
graph.add_node("architect", architect_agent)
graph.add_node("coder", coder_agent)
graph.add_node("reviewer", reviewer_agent)

graph.add_edge("planner", "architect")
graph.add_edge("architect", "coder")
graph.add_conditional_edges(
    "coder",
    lambda s: "reviewer" if s.get("status") == "DONE" else "coder",
    {"reviewer": "reviewer", "coder": "coder"}
)
graph.add_conditional_edges(
    "reviewer",
    review_router,
        {
            "END": END,
            "coder": "coder"
        }
)

graph.set_entry_point("planner")
agent = graph.compile()
if __name__ == "__main__":
    result = agent.invoke({"user_prompt": "Build a colourful modern todo app in html css and js"},
                          {"recursion_limit": 100})
    print("Final State:", result)
