# Gaurav Shinde - AI Engineer Portfolio

Personal portfolio website showcasing AI engineering projects, RAG systems, and LLM implementations.

## Live Demo

- **Portfolio:** https://gaurav-ai-engineer.web.app
- **GitHub:** https://github.com/Gaurav-shinde2207

## About

AI Engineer with a Mechanical Engineering background, specializing in production RAG systems, LLM fine-tuning, and agentic workflows. Currently building S-Core, a RAG chatbot for public sector bank branch staff that resolves 75% of transaction issues without escalation.

## Projects

| Project | Description | Key Technologies |
|---------|-------------|-----------------|
| **CafeMind** | Gemini-powered RAG chatbot for café ordering with staff dashboard | Gemini, FastAPI, Cloud SQL, React |
| **FinSight RAG** | Production RAG with grounded answers and page-level citations; hallucination detection | FastAPI, ChromaDB, BGE, Groq, RAGAS |
| **SQLMind** | Self-correcting SQL agent in LangGraph with bounded retries and correction memory | LangGraph, FastAPI, SQLite, Groq |
| **S-Core RAG** | Client-facing RAG chatbot for public sector bank (code: client-private) | Ollama, Llama 3.1 8B, LangChain, Oracle DB |
| **SQL2NL** | Fine-tuned Llama 3.2 3B translating CTEs/window functions to executive-level explanations | QLoRA/Unsloth, GGUF, llama.cpp |

## Certifications

- Generative AI with Large Language Models (DeepLearning.AI · AWS)
- Machine Learning Specialization (DeepLearning.AI · Stanford)
- Unsupervised Learning, Recommenders, Reinforcement Learning (DeepLearning.AI · Stanford)
- Advanced Learning Algorithms (DeepLearning.AI · Stanford)
- Supervised Machine Learning: Regression & Classification (DeepLearning.AI · Stanford)

## Contact

- **Email:** shindegaurav2201@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/gaurav-shinde-2182b51a1/
- **Calendly:** https://calendly.com/shindegaurav2201

## Repository Structure

```
├── index.html          # Main portfolio website
├── style.css           # Shared stylesheet used by all pages
├── firebase.json       # Firebase hosting config
├── case-score.html     # S-CORE RAG case study
├── case-finsight.html  # FinSight RAG case study
├── case-sqlmind.html   # SQLMind case study
├── case-sql2nl.html    # SQL2NL case study
└── case-churn.html     # (Removed - Customer Churn API project)
```

## Deployment

Deployed to Firebase Hosting: `npx firebase deploy --only hosting`

## License

MIT