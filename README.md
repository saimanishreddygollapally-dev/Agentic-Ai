# 🤖 Agentic AI Coding Assistant

An intelligent **multi-agent AI coding assistant** built using **LangGraph**, **LangChain**, **Groq LLM**, and **Streamlit**. The system orchestrates multiple AI agents that collaborate to analyze software requirements, generate implementation plans, design project architecture, and produce working code through a structured workflow.

---

# 🚀 Features

### 🧠 Multi-Agent Workflow
- Planner Agent for requirement analysis
- Architect Agent for implementation planning
- Coder Agent for code generation
- LangGraph-based agent orchestration

### 💻 Intelligent Code Generation
- Converts natural language prompts into source code
- Generates complete frontend projects
- Modular implementation
- Structured code generation pipeline

### 🔄 Workflow Management
- Stateful execution using LangGraph
- Shared graph state
- Sequential agent execution
- Structured task planning

### 🌐 Interactive Interface
- Streamlit web application
- Simple prompt-based UI
- Displays generated project files

---

# 🏗️ Architecture

```text
             User Prompt
                  │
                  ▼
          Planner Agent
                  │
                  ▼
         Architect Agent
                  │
                  ▼
           Coder Agent
                  │
                  ▼
        Generated Project
```

---

# 🛠️ Tech Stack

### AI Framework
- LangGraph
- LangChain

### Large Language Model
- Groq API

### Backend
- Python

### Validation
- Pydantic

### Frontend
- Streamlit

---

# 📂 Project Structure

```text
Agentic-AI/
│
├── agent/
│   ├── __init__.py
│   ├── graph.py
│   ├── prompts.py
│   ├── states.py
│   └── tools.py
│
├── app.py
├── main.py
├── pyproject.toml
├── uv.lock
├── .env.example
├── .gitignore
└── README.md
```

---

# ⚙️ Workflow

1. User enters a programming request.
2. Planner Agent analyzes the problem.
3. Architect Agent creates an implementation strategy.
4. Coder Agent generates the required source code.
5. Generated files are presented through the Streamlit interface.

---

# 📦 Installation

### Clone the repository

```bash
git clone https://github.com/your-username/Agentic-AI.git
```

### Navigate to the project

```bash
cd Agentic-AI
```

### Install dependencies

```bash
uv sync
```

---

# 🔐 Environment Variables

Create a `.env` file in the project root.

```env
GROQ_API_KEY=your_groq_api_key
```

A sample configuration is available in `.env.example`.

---

# ▶️ Run the Application

```bash
streamlit run app.py
```

---

# 🧩 Agent Responsibilities

## Planner Agent

- Understands user requirements
- Breaks complex tasks into smaller implementation steps

## Architect Agent

- Designs project architecture
- Plans implementation sequence
- Defines project structure

## Coder Agent

- Generates production-ready code
- Implements each planned task
- Produces structured project files

---

# 💡 Example Prompt

```
Build a responsive calculator using HTML, CSS, and JavaScript.
```

The assistant generates:

- Project structure
- HTML
- CSS
- JavaScript
- Organized source files

---

# 📈 Future Improvements

- Reviewer Agent for automated code review
- Iterative feedback loop between Coder and Reviewer
- Retrieval-Augmented Generation (RAG)
- Multi-language code generation
- Unit test generation
- GitHub repository integration
- Docker support
- CI/CD pipeline
- Sandboxed code execution
- Long-term conversational memory

---

# 🎯 Skills Demonstrated

- Multi-Agent AI Systems
- Agentic Workflow Design
- LangGraph State Management
- LangChain
- Prompt Engineering
- LLM Orchestration
- Python
- Streamlit
- Pydantic
- AI Application Development

---

# 📄 License

This project is licensed under the MIT License.