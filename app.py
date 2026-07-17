import streamlit as st

from agent.graph import agent

st.set_page_config(
    page_title="Agentic AI Software Engineer",
    page_icon="🤖",
    layout="wide"
)

st.title("🤖 Agentic AI Software Engineer")

recursion_limit = st.sidebar.number_input(
    "Recursion Limit",
    min_value=10,
    max_value=500,
    value=100,
)

user_prompt = st.text_area(
    "Describe your application",
    placeholder="Build a colourful modern todo app using HTML, CSS and JavaScript",
    height=180,
)

if st.button("🚀 Generate Project"):

    if not user_prompt.strip():
        st.warning("Please enter a prompt.")
        st.stop()

    status = st.status("Running Agent...", expanded=True)

    try:

        status.write("🟢 Planner")
        status.write("🟢 Architect")
        status.write("🟡 Coder")
        status.write("🟣 Reviewer")

        result = agent.invoke(
            {
                "user_prompt": user_prompt
            },
            {
                "recursion_limit": recursion_limit
            }
        )

        status.update(
            label="Project Generated Successfully",
            state="complete"
        )

        st.success("Generation Completed")

        st.subheader("Final State")

        st.json(result)

    except Exception as e:
        status.update(
            label="Generation Failed",
            state="error"
        )
        st.exception(e)