export const resume = {
  targetCompany: 'Acme Corp',
  applyJobTitle: 'Senior AI/ML Engineer',
  name: 'Gabriela Covan',
  title: 'Senior AI/ML Engineer',
  contact:
    'Bucharest, Romania • gabriela.covan@outlook.com • linkedin.com/in/gabriela-covan-67697140a',
  summary:
    'Senior AI/ML Engineer with over 8 years of experience designing, implementing, and deploying scalable AI and machine learning systems. Expertise in computer vision, NLP, deep learning, and AI pipelines. Skilled at optimizing model performance, integrating LLMs and ML models into cloud-native architectures, and leading AI-driven projects from prototyping to production.',
  skills: [
    {
      category: 'Programming & Scripting',
      items: 'Python, Bash, JavaScript, SQL, JSON, Regex',
    },
    {
      category: 'AI & Machine Learning',
      items:
        'Machine Learning, Deep Learning, Supervised Learning, Unsupervised Learning, Reinforcement Learning, Model Evaluation',
    },
    {
      category: 'Data Science',
      items: 'Data Cleaning, Data Visualization, Feature Engineering, Statistical Analysis',
    },
    {
      category: 'Language Processing',
      items:
        'Natural Language, Text Processing, Named Entity, Sentiment Analysis, Tokenization, Embeddings',
    },
    {
      category: 'LLMs',
      items:
        'Model Inference, Prompt Design, Fine Tuning, Embedding Search, RAG, Multi-agent Systems',
    },
    {
      category: 'Speech',
      items:
        'Speech Recognition, Speech Synthesis, Voice Control, Voice Assistant, Transcription',
    },
    {
      category: 'Vision',
      items:
        'Image Processing, Optical Character Recognition, Object Detection, Document Analysis',
    },
    {
      category: 'Frameworks',
      items:
        'LangChain, LlamaIndex, PyTorch, TensorFlow, Scikit-learn, FastAPI, Flask, Streamlit',
    },
    {
      category: 'Data Tools',
      items: 'Pandas, NumPy, Matplotlib, Seaborn, OpenCV',
    },
    {
      category: 'Systems & DevOps',
      items:
        'Linux, Git, Docker, Kubernetes, REST API, WebSocket, CI/CD, Logging, Debugging',
    },
    {
      category: 'Cloud & Deployment',
      items: 'AWS, Google Cloud, Azure, Cloud Functions, Serverless, Containerization',
    },
    {
      category: 'Software Engineering',
      items:
        'OOP, Design Patterns, Testing, Code Review, Documentation, Agile, Scrum, Version Control',
    },
    {
      category: 'Databases',
      items: 'PostgreSQL, MySQL, SQLite, MongoDB, Redis',
    },
    {
      category: 'Automation',
      items: 'Scripting, Workflow Automation, Web Scraping, API Integration',
    },
  ],
  experience: [
    {
      company: 'Textback.ai',
      location: 'Tallinn, Estonia',
      role: 'Senior AI Engineer',
      dates: '01/2023 - 05/2026',
      bullets: [
        'Architected and implemented a real-time AI-driven 3D body scanning platform, integrating TensorFlow 2.15 and PyTorch 2.2 models with OpenCV 4.9 for accurate body measurements.',
        'Designed and deployed AI inference microservices using FastAPI 0.103, achieving <200ms latency for real-time predictions.',
        'Integrated LLM-based conversational AI using LangChain 0.1.15 and Hugging Face Transformers 4.36, enabling multi-turn dialogue and context-aware responses.',
        'Built RAG pipelines with FAISS 1.7, improving retrieval accuracy by 35% for dynamic knowledge base queries.',
        'Optimized model serving with ONNX 1.14, achieving CPU/GPU acceleration and reducing inference costs by 40%.',
        'Developed real-time streaming pipelines with RabbitMQ 3.11, Redis 7, and WebSockets, supporting live dashboards for virtual fitting experiences.',
        'Designed and deployed GraphQL APIs with Ariadne 0.15, improving personalized recommendation query efficiency by 50%.',
        'Implemented model monitoring and versioning with MLflow, enabling reproducible experiments and rollback for production models.',
        'Conducted end-to-end model performance profiling, tuning hyperparameters, batch sizes, and GPU utilization for optimal throughput.',
        'Collaborated with cross-functional teams to define AI architecture, align ML pipelines with business KPIs, and ensure scalability and security.',
        'Applied unit testing and automated validation on all AI models to maintain high reliability in production.',
      ],
      technologies:
        'Python 3.11, TensorFlow 2.15, PyTorch 2.2, LangChain 0.1.15, Hugging Face Transformers 4.36, FAISS 1.7, ONNX 1.14, RabbitMQ 3.11, Redis 7, Kubernetes 1.27, AWS Lambda, Terraform 1.6',
    },
    {
      company: 'easySales Global',
      location: 'Bucharest, Romania',
      role: 'Artificial Intelligence Engineer',
      dates: '11/2019 - 12/2022',
      datesMuted: true,
      bullets: [
        'Migrated monolithic backend to AI-focused microservices supporting asynchronous ML model deployment.',
        'Built event-driven anomaly detection pipelines and NLP-based decision intelligence systems.',
        'Developed streaming pipelines with Kafka and Redis for real-time AI inference and analytics.',
        'Automated model retraining workflows to handle model drift and maintain production accuracy.',
        'Deployed AI microservices on AWS Fargate with CI/CD pipelines using GitHub Actions and ArgoCD.',
        'Implemented JWT-based authentication and RBAC for secure AI service access.',
        'Built ETL pipelines for preprocessing structured and unstructured data for ML workflows.',
        'Collaborated with cross-functional teams to align AI outputs with business KPIs.',
      ],
      technologies:
        'Python 3.9, Scikit-learn 1.2, Celery 5.2, Kafka 3.3, Redis 6.2, PostgreSQL 13, AWS Fargate, ArgoCD 2.8',
    },
    {
      company: 'Neo Vision',
      location: 'Bucharest, Romania',
      role: 'Machine Learning Engineer',
      dates: '04/2018 - 10/2019',
      datesMuted: true,
      bullets: [
        'Built and maintained NLP-based models for customer messaging systems, focusing on intent detection, classification, and reply generation.',
        'Created data pipelines to preprocess, clean, and annotate text data for supervised learning tasks.',
        'Fine-tuned pre-trained transformer models for domain-specific tasks with improved accuracy and lower latency.',
        'Developed web APIs in Flask and FastAPI to expose ML capabilities to frontend and third-party clients.',
        'Worked closely with data engineers and product teams to align machine learning outputs with business metrics and KPIs.',
        'Automated model retraining and evaluation workflows to support continuous learning from user feedback.',
      ],
    },
  ],
  education: [
    {
      institution: 'University of Bucharest',
      location: 'Bucharest, Romania',
      degree: "Bachelor's Degree",
      field: 'Computer Science',
      dates: '04/2014 - 03/2018',
    },
  ],
}
