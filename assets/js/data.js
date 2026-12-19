/* =========================================================
   PORTFOLIO DATA, single source of truth for projects.
   All content comes from Jazib's resume. To add a project:
   copy one object, give it a unique `slug`, and drop images in
   assets/images/projects/<slug>/  (cover.webp, 01.webp, 02.webp ...)
   ========================================================= */
window.PORTFOLIO = {
  github: "jayy0335",

  /* GitHub section settings.
     hideRepos: repo names that must NOT appear on the site (exact names, case does not matter).
     onlyRepos: if you list names here, ONLY these repos appear (leave empty [] to show all except hidden ones). */
  hideRepos: ["jayy0335.github.io", "Jayy0335", "Simple-Chatbot"],
  onlyRepos: ["CrewAI-Multi-Agent-Research-System", "Rag-Based-QA-System","Patient_Registration_System"],

  /* Certificates: each card opens "url" in a new tab. Rename titles here once you know the exact course names. */
  certificates: [
    { title: "Supervised Machine Learning: Regression and Classification", issuer: "DeepLearning.AI on Coursera", url: "https://www.coursera.org/account/accomplishments/verify/N7P8IB56PM18" },
    { title: "Advanced Learning Algorithms", issuer: "DeepLearning.AI on Coursera", url: "https://www.coursera.org/account/accomplishments/verify/H7LGPN0W6THL" },
    { title: "Data Analysis with Python: From Raw Data to Insights", issuer: "IBM on Coursera", url: "https://www.coursera.org/account/accomplishments/verify/F5CGP564MP34" },
    { title: "Data Analysis with Python (badge)", issuer: "Coursera on Credly", url: "https://www.credly.com/badges/41f34648-63f0-43d4-9bf6-8eab591f6773/linked_in_profile" },
    { title: "Claude Academy completion badge (1 of 3)", issuer: "Claude Academy", url: "https://academy.claude.com/verify/7ad47341c8e1ee3533498c76241f78c6" },
    { title: "Claude Academy completion badge (2 of 3)", issuer: "Claude Academy", url: "https://academy.claude.com/verify/13e8ea0017284c961e89651e8d6a7449" },
    { title: "Claude Academy completion badge (3 of 3)", issuer: "Claude Academy", url: "https://academy.claude.com/verify/3320b87c469de3822fa8d14ea1886071" },
    { title: "HackerRank skill certificate", issuer: "HackerRank", url: "https://www.hackerrank.com/certificates/172c14d845d2" },
    { title: "Udemy course certificate", issuer: "Udemy", url: "https://www.udemy.com/certificate/UC-ecaede45-4d3f-4cba-815e-5de394b1f495/" }
  ],

  categories: ["All", "Agentic AI", "RAG & Search", "Computer Vision", "Voice", "LLM Apps", "Data & DevOps", "ML"],

  projects: [
    {
      slug: "kinetic-ai-workflow-platform",
      title: "Kinetic AI Workflow Platform",
      category: "Agentic AI",
      context: "Personal project",
      featured: true,
      summary:
        "A no-code AI agent platform where users build automated workflows in a drag-and-drop editor or with natural language prompts.",
      description:
        "A no-code AI agent platform that I developed and deployed. Users build automated workflows through a visual drag-and-drop editor and natural language prompts. LLM-powered agents work with web search, file handling, HTTP APIs, webhooks and long-term memory. The platform supports real-time tool calling, streaming responses, workflow validation and human-controlled execution.",
      highlights: [
        "Visual drag-and-drop workflow editor plus natural language prompts",
        "Agents with web search, file handling, HTTP APIs, webhooks and long-term memory",
        "Real-time tool calling and streaming responses",
        "Workflow validation and human-controlled execution",
        "Works with several LLM providers: Ollama, Anthropic, Gemini and DeepSeek"
      ],
      stack: ["FastAPI", "Vue 3", "SQLite", "Docker", "MCP", "Ollama", "Anthropic", "Gemini", "DeepSeek"]
    },
    {
      slug: "agentic-customer-support",
      title: "Agentic AI Customer Support System",
      category: "Agentic AI",
      context: "7CTECH · Professional",
      featured: true,
      summary:
        "A LangGraph multi-agent system that automates customer query and ticket resolution for e-commerce platforms.",
      description:
        "Built for e-commerce platforms to automate customer queries and ticket resolution. The workflow is split across specialised agents for intent detection, query classification, flow orchestration and response generation, grounded in FAQ and QnA knowledge bases. Prompt engineering and prompt caching were applied to improve accuracy, performance and cost efficiency.",
      highlights: [
        "Multi-agent workflow: intent detection, query classification, orchestration, response generation",
        "Responses grounded in FAQ and QnA knowledge bases",
        "Prompt engineering + prompt caching for accuracy, speed and lower LLM cost"
      ],
      stack: ["LangGraph", "LangChain", "Python", "LLMs", "Prompt Caching"]
    },
    {
      slug: "smartcrop-ai",
      title: "SmartCrop AI",
      category: "Computer Vision",
      context: "7CTECH · Professional",
      featured: true,
      summary:
        "Category-aware product segmentation and cropping with Meta's SAM3, producing clean apparel embeddings for similarity search.",
      description:
        "A computer vision pipeline that uses Meta's SAM3 to segment and crop products in a category-aware way. The cleaner crops yield high-quality apparel embeddings optimised for similarity search and recommendation systems.",
      highlights: [
        "Category-aware segmentation and cropping with Meta SAM3",
        "High-quality apparel embeddings for similarity search",
        "Feeds directly into recommendation systems"
      ],
      stack: ["SAM3", "Computer Vision", "Python", "Torch", "Embeddings"]
    },
    {
      slug: "clickhouse-vector-pipeline",
      title: "ClickHouse Vector Search Pipeline",
      category: "RAG & Search",
      context: "7CTECH · Professional",
      featured: true,
      summary:
        "A scalable embedding pipeline with vector similarity indexing, built to handle millions of product records.",
      description:
        "A pipeline built with Python, LangChain and ClickHouse that generates and stores embeddings with vector similarity indexing. Optimised with parallel processing, batching and streaming to handle millions of product records, with robust error handling and logging.",
      highlights: [
        "Embedding generation + vector similarity indexing in ClickHouse",
        "Parallel processing, batching and streaming at million-record scale",
        "Robust error handling and logging"
      ],
      stack: ["ClickHouse", "LangChain", "Python", "Vector Search"]
    },
    {
      slug: "voice-ordering-agent",
      title: "AI Voice Ordering Agent",
      category: "Voice",
      context: "Personal project",
            summary:
        "A real-time, low-latency voice system for human-like call handling and accurate order processing.",
      description:
        "A real-time voice system built on FastAPI and WebSockets that handles calls in a human-like way. AI intent recognition combined with a state-driven flow keeps order processing accurate.",
      highlights: [
        "Real-time, low-latency streaming over WebSockets",
        "AI intent recognition for natural conversation",
        "State-driven flow for accurate order capture"
      ],
      stack: ["FastAPI", "WebSockets", "Intent Recognition", "Python"]
    },
    {
      slug: "semantic-recommendation-engine",
      title: "Semantic Recommendation Engine",
      category: "RAG & Search",
      context: "7CTECH · Professional",
      summary:
        "E-commerce product recommendations using TF-IDF and cosine similarity on top of the Qdrant vector database.",
      description:
        "An AI-powered product recommendation system for e-commerce that combines TF-IDF with cosine similarity and is integrated with the Qdrant vector database for fast, scalable and accurate retrieval.",
      highlights: [
        "TF-IDF + cosine similarity scoring",
        "Qdrant vector database for fast, scalable retrieval"
      ],
      stack: ["Qdrant", "TF-IDF", "Scikit-learn", "Python"]
    },
    {
      slug: "fabric-composition-extractor",
      title: "Fashion Fabric Composition Extractor",
      category: "Data & DevOps",
      context: "7CTECH · Professional",
      summary:
        "A scraping + LLM pipeline that extracts fabric compositions as structured, confidence-scored data.",
      description:
        "A data pipeline that scrapes product information from multiple platforms using ScrapeLLS, CrewAI, Playwright and Selenium. It matches images and extracts fabric compositions with high accuracy using LLMs and Pydantic for structured, confidence-scored outputs.",
      highlights: [
        "Multi-platform scraping with Playwright, Selenium, ScrapeLLS and CrewAI",
        "Image matching + LLM extraction",
        "Pydantic-validated, confidence-scored output"
      ],
      stack: ["CrewAI", "Playwright", "Selenium", "Pydantic", "LLMs"]
    },
    {
      slug: "fashion-image-tagging",
      title: "Fashion Image Analysis & Tagging",
      category: "Computer Vision",
      context: "7CTECH · Professional",
      summary:
        "Collects images from several APIs and uses Gemini to generate tags and descriptions at scale.",
      description:
        "Collected data from several APIs, downloaded the images and used Gemini (via Python) to analyse each image and generate tags and descriptions from a given prompt.",
      highlights: [
        "Multi-API data collection and image download",
        "Gemini-driven analysis, tagging and descriptions"
      ],
      stack: ["Gemini", "Python", "Prompt Engineering"]
    },
    {
      slug: "gemini-prompt-caching",
      title: "Prompt Caching for Gemini LLMs",
      category: "LLM Apps",
      context: "7CTECH · Professional",
      summary:
        "A caching mechanism that avoids redundant prompt generation for long, repetitive inputs.",
      description:
        "Implemented a caching mechanism that avoids redundant prompt generation for long, repetitive inputs, significantly reducing Gemini API costs and inference overhead.",
      highlights: [
        "Avoids redundant prompt generation on repetitive inputs",
        "Reduces Gemini API cost and inference overhead"
      ],
      stack: ["Gemini", "Prompt Caching", "Python"]
    },
    {
      slug: "aws-cicd-pipeline",
      title: "Automated CI/CD Pipeline on AWS",
      category: "Data & DevOps",
      context: "7CTECH · Professional",
      summary:
        "Zero-touch deployments: every GitHub commit is built, containerised, pushed to ECR and deployed to EC2.",
      description:
        "A fully automated pipeline using AWS CodePipeline, CodeBuild and CodeDeploy, integrated with GitHub. Docker images are built via a custom buildspec.yaml, pushed to Amazon ECR and deployed to EC2 using appspec.yaml and shell scripts, giving zero-touch deployment after each commit.",
      highlights: [
        "CodePipeline + CodeBuild + CodeDeploy wired to GitHub",
        "Docker images built via custom buildspec.yaml and pushed to ECR",
        "EC2 deployment via appspec.yaml and shell scripts"
      ],
      stack: ["AWS CodePipeline", "CodeBuild", "CodeDeploy", "Docker", "ECR", "EC2"]
    },
    {
      slug: "mcp-client-langchain",
      title: "MCP Client with LangChain",
      category: "Agentic AI",
      context: "Personal project",
      summary:
        "A Python MCP client that lets a ReAct agent dynamically call multiple MCP servers.",
      description:
        "A Python-based MCP client that integrates external tools and data sources into LLM workflows. Uses a Multi-Server MCP Client for a multi-server architecture and a LangChain ReAct agent to dynamically invoke MCP servers (for example weather insights and data retrieval), with asynchronous execution, environment-driven configuration and structured response handling.",
      highlights: [
        "Multi-server MCP architecture",
        "ReAct agent invoking tools dynamically",
        "Async execution, env-driven config, structured responses"
      ],
      stack: ["MCP", "LangChain", "ReAct", "Python", "asyncio"]
    },
    {
      slug: "multi-agent-orchestration",
      title: "AI Multi-Agent Orchestration System",
      category: "Agentic AI",
      context: "Personal project",
      summary:
        "Researcher, content-creator and writer agents collaborating through CrewAI and LiteLLM.",
      description:
        "A multi-agent system built with CrewAI and LiteLLM that simulates collaboration between specialised agents (researcher, content creator, writer), with dynamic task delegation, memory-based reasoning and API-enhanced search.",
      highlights: [
        "Specialised researcher / creator / writer agents",
        "Dynamic task delegation and memory-based reasoning",
        "API-enhanced search"
      ],
      stack: ["CrewAI", "LiteLLM", "Python"]
    },
    {
      slug: "openclaw-automation-agent",
      title: "OpenClaw Personal Automation Agent",
      category: "Agentic AI",
      context: "Personal project",
      summary:
        "A personal AI agent on WhatsApp and Google services that sends emails, schedules meetings and runs cron jobs.",
      description:
        "A personal AI agent built with OpenClaw and integrated with WhatsApp and Google services to send emails, schedule meetings and manage workflows through natural language. Cron-based automation handles scheduled and background tasks.",
      highlights: [
        "Natural-language control over email and calendar",
        "WhatsApp + Google services integration",
        "Cron-based scheduled and background automation"
      ],
      stack: ["OpenClaw", "WhatsApp", "Google APIs", "Cron"]
    },
    {
      slug: "rag-qa-gemini-pinecone",
      title: "RAG Q&A System (Gemini + Pinecone)",
      category: "RAG & Search",
      context: "Personal project",
      summary:
        "Context-aware answers from CSV data using embeddings, semantic search and dynamic prompt construction.",
      description:
        "A Python Q&A system that generates context-aware answers from CSV data, with data preprocessing, embedding generation, semantic search in Pinecone and dynamic prompt construction for Gemini.",
      highlights: [
        "CSV preprocessing and embedding generation",
        "Semantic search in Pinecone",
        "Dynamic prompt construction for Gemini"
      ],
      stack: ["Gemini", "Pinecone", "RAG", "Python"]
    },
    {
      slug: "nl-to-sql-gemini",
      title: "Natural Language to SQL App",
      category: "LLM Apps",
      context: "Personal project",
      summary:
        "A Streamlit app where Gemini turns plain-English questions into SQL and runs them on SQLite.",
      description:
        "A Streamlit app that uses Google Gemini to convert natural-language questions into SQL, runs them against a local SQLite database and displays the results, with prompt engineering, SQL parsing and error handling.",
      highlights: [
        "Natural language to SQL via Gemini",
        "Executes on SQLite and shows results instantly",
        "Prompt engineering, SQL parsing and error handling"
      ],
      stack: ["Streamlit", "Gemini", "SQLite", "Python"]
    },
    {
      slug: "laptop-price-prediction",
      title: "Laptop Price Prediction Model",
      category: "ML",
      context: "Personal project",
      summary:
        "Regression models (linear, multiple, polynomial) evaluated with MSE and R².",
      description:
        "Predicted laptop prices using linear, multiple linear and polynomial regression with scikit-learn pipelines, evaluating performance with MSE and R².",
      highlights: [
        "Linear, multiple-linear and polynomial regression",
        "Pipelines, MSE and R² evaluation"
      ],
      stack: ["Scikit-learn", "Pandas", "NumPy", "Python"]
    },
    {
      slug: "agents-voice",
      title: "Agent's Voice: Final Year Project",
      category: "Voice",
      context: "Academic project",
      summary:
        "A voice assistant that opens apps, controls music playback and adjusts volume via speech recognition.",
      description:
        "My final-year project: a voice assistant that uses speech recognition to perform tasks such as opening applications, controlling music playback and adjusting volume.",
      highlights: [
        "Speech-recognition driven commands",
        "Open apps, control music, adjust volume"
      ],
      stack: ["Speech Recognition", "Python"]
    }
  ]
};
