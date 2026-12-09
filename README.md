# AI Learning Repository

A personal learning repository documenting my journey into **Artificial Intelligence (AI)**, **Machine Learning (ML)**, **Deep Learning**, and modern **Generative AI**.

The goal is to understand AI concepts from the fundamentals and gradually explore practical implementations, tools, and real-world applications.

## Learning roadmap

| Area | Topics |
|---|---|
| Artificial Intelligence | Intelligence, problem-solving, search, and AI applications |
| Machine Learning | Supervised learning, unsupervised learning, classification, and regression |
| Deep Learning | Neural networks, activation functions, and model training |
| Generative AI | LLMs, tokens, embeddings, prompts, and transformers |
| Retrieval-Augmented Generation | RAG, vector databases, and semantic search |
| Agentic AI | AI agents, tool calling, workflows, and multi-agent concepts |
| AI Development Tools | Hugging Face, LangChain, LangGraph, and MCP |

## Featured project: MarketPulse

MarketPulse is an educational B2B sales and marketing intelligence platform planned with the MERN stack.

- [Project requirements](docs/MARKETPULSE_PROJECT_DOCUMENTATION.md)
- [Complete system architecture](docs/MARKETPULSE_ARCHITECTURE.md)
- [Implementation status and local setup](docs/MARKETPULSE_IMPLEMENTATION.md)

### Current implementation

The foundation branch contains a React/Vite frontend shell and an Express/MongoDB backend scaffold with environment validation, security middleware, a health endpoint, and workspace scripts. Authentication and CRM business features are planned next.

### Run locally

Requirements: Node.js 20.19+, npm, and MongoDB.

```bash
npm install
```

Copy `backend/.env.example` to `backend/.env` and set your MongoDB connection string. Copy `frontend/.env.example` to `frontend/.env`.

Then run from the repository root:

```bash
npm run dev
```

- Frontend: normally `http://localhost:5173`
- Backend health: `http://localhost:5000/api/health`

Never commit local `.env` files or secrets.

## Learning tools

- Python and Jupyter Notebook
- Hugging Face
- LangChain and LangGraph
- Large Language Model APIs
- Git and GitHub

This is a learning roadmap; notes, examples, experiments, and projects will be added as I learn.

## Connect

**Aman kumar**  
GitHub: [@aman-kr-chy](https://github.com/aman-kr-chy)

---

⭐ Suggestions and feedback are welcome.
