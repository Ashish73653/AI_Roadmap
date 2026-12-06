# 🚀 AI Engineer — Complete Learning Syllabus

> A self-paced, topic-by-topic roadmap to become capable of working in **AI, Machine Learning, Generative AI, AI Backend Development and MLOps**.
> DSA (Java) is practised **independently** and is intentionally not part of this roadmap.

**Target skill profile:** Software Engineering + AI/ML + Generative AI + Cloud Deployment

**Strongest career combination:** `Java + DSA (independent) + Python + ML fundamentals + GenAI + Backend + AWS`

**Roles this prepares you for:** Generative AI Engineer · AI Application Developer · Python Backend Engineer · Junior ML Engineer · MLOps-oriented roles

---

## 📖 How to use this repository

1. Work through the parts in the **recommended order** (see [Learning Order](#-learning-order)).
2. Tick `[x]` a topic only when you can **implement or explain it without a tutorial**.
3. For every part, keep your code, notes and mini-projects in its own folder and push regularly.
4. Don't measure progress by courses finished — measure it by whether you can build things on your own.

### Suggested repository structure

```
ai-engineer-journey/
├── README.md                      # this syllabus + progress tracker
├── 01-python/
├── 02-math-stats/
├── 03-data-analysis/
├── 04-machine-learning/
├── 05-deep-learning/
├── 06-genai-llm/
├── 07-rag/
├── 08-agents-langgraph-mcp/
├── 09-backend-fastapi/
├── 10-mlops-deployment/
├── 11-aws-for-ai/
├── 12-security-evaluation/
├── 13-system-design/
├── 14-projects/
│   ├── signalsleuth/
│   ├── cloudspend-detective/
│   ├── schemaguard/
│   ├── evidencelens/
│   └── accessgraph/
├── 15-interview-prep/
└── 16-specializations/
```

Each folder can contain: `notes.md`, `exercises/`, `mini-projects/`, and a short `what-i-learned.md`.

### Suggested commit convention

```
learn(python): add generators and decorators notes
build(rag): implement recursive chunking + FAISS retrieval
fix(fastapi): correct JWT expiry handling
eval(signalsleuth): add 150-incident benchmark
docs: update progress tracker
```

---

## 📊 Progress Overview

Update this table as you complete each part.

| # | Part | Priority | Type | Status |
|---|------|----------|------|--------|
| 1 | Python Programming Fundamentals | High | Foundation — must complete | ⬜ Not started |
| 2 | Mathematics and Statistics for AI | Medium | Foundation — important for ML | ⬜ Not started |
| 3 | Data Analysis and Data Processing | High | Foundation — must complete | ⬜ Not started |
| 4 | Machine Learning Fundamentals | High | Core AI knowledge | ⬜ Not started |
| 5 | Deep Learning and Neural Networks | Medium | Advanced AI/ML roles | ⬜ Not started |
| 6 | Generative AI and LLM Fundamentals | High | Major career specialization | ⬜ Not started |
| 7 | Retrieval-Augmented Generation (RAG) | High | Essential GenAI skill | ⬜ Not started |
| 8 | LangChain, LangGraph and AI Agents | High | Essential for modern GenAI apps | ⬜ Not started |
| 9 | Backend Development for AI Applications | High | Must complete for AI jobs | ⬜ Not started |
| 10 | MLOps and AI Application Deployment | Medium | Production engineering | ⬜ Not started |
| 11 | AWS for AI Engineering | High | Your existing advantage | ⬜ Not started |
| 12 | AI Security, Responsible AI and Evaluation | Medium | Production knowledge | ⬜ Not started |
| 13 | System Design for AI Applications | Medium | Stronger engineering roles | ⬜ Not started |
| 14 | Projects and Practical Implementation | High | Portfolio | ⬜ Not started |
| 15 | Technical Interview Syllabus | High | Interview readiness | ⬜ Not started |
| 16 | Optional Specializations | Later | Based on job descriptions | ⬜ Not started |

Status legend: ⬜ Not started · 🟨 In progress · ✅ Completed

---

## 🧭 Learning Order

You shouldn't study everything simultaneously. Follow this dependency order:

1. **Programming foundations** — Python → OOP → Advanced Python
2. **Data foundations** — NumPy → Pandas → Statistics → Data visualization
3. **Machine Learning** — ML algorithms → Scikit-learn → Model evaluation
4. **Deep Learning** — Neural networks → PyTorch → Transformers
5. **Generative AI** — LLMs → Prompt engineering → Embeddings → APIs
6. **RAG engineering** — Chunking → Vector DB → Retrieval → Reranking → Evaluation
7. **Agent engineering** — LangChain → LangGraph → Tools → MCP → Multi-agent systems
8. **Application engineering** — FastAPI → PostgreSQL → Authentication → Testing
9. **Production engineering** — Docker → AWS → CI/CD → MLOps → Monitoring
10. **Advanced engineering** — Security → System design → Optimization → Interview preparation

## 🎯 Priority Guide

| Priority | Subject | Why |
|----------|---------|-----|
| 🔴 High | Python | Strong programming foundation |
| 🔴 High | FastAPI + SQL | Build backend applications |
| 🔴 High | ML fundamentals | Understand how models work |
| 🔴 High | LLM fundamentals | Understand modern AI |
| 🔴 High | RAG | Build enterprise AI applications |
| 🔴 High | LangGraph | Build agent workflows |
| 🔴 High | AWS deployment | Use your existing advantage |
| 🟡 Medium | Deep Learning | Stronger ML foundations |
| 🟡 Medium | MLOps | Production ML workflows |
| 🟡 Medium | MCP | Modern tool integration |
| 🟢 Later | Advanced fine-tuning | Explore after LLM fundamentals |
| 🟢 Later | Computer Vision | Optional specialization |

---

# PART 1 — Python Programming Fundamentals

> **Foundation — must complete.** Python is the primary language for your AI journey. Don't just learn syntax; you should be comfortable writing complete programs.

📁 Folder: `01-python/`

### 1.1 Python basics
- [ ] Introduction to Python and its ecosystem
- [ ] Python installation and IDE setup
- [ ] Variables and naming conventions
- [ ] Data types: int, float, string, boolean
- [ ] Type conversion and type checking
- [ ] Operators: arithmetic, logical, comparison and assignment
- [ ] Conditional statements: `if`, `elif`, `else`
- [ ] Loops: `for`, `while`, `break`, `continue` and `pass`
- [ ] Input and output
- [ ] String formatting and f-strings

### 1.2 Python data structures
- [ ] Lists and list operations
- [ ] Tuples and immutability
- [ ] Sets and set operations
- [ ] Dictionaries and key-value pairs
- [ ] Nested data structures
- [ ] List, dictionary and set comprehensions
- [ ] Sorting and custom sorting
- [ ] Iterating over collections
- [ ] Mutable vs immutable objects
- [ ] Shallow copy vs deep copy

### 1.3 Functions and modular programming
- [ ] Defining and calling functions
- [ ] Parameters and arguments
- [ ] Positional and keyword arguments
- [ ] Default arguments
- [ ] `*args` and `**kwargs`
- [ ] Return values
- [ ] Lambda functions
- [ ] Scope: local and global variables
- [ ] Modules and packages
- [ ] Import statements
- [ ] Creating reusable Python modules

### 1.4 Object-oriented programming
- [ ] Classes and objects
- [ ] Constructors (`__init__`)
- [ ] Instance and class variables
- [ ] Instance, class and static methods
- [ ] Inheritance
- [ ] Polymorphism
- [ ] Encapsulation
- [ ] Abstraction
- [ ] Method overriding
- [ ] Composition
- [ ] Dunder methods
- [ ] Properties and decorators

### 1.5 Advanced Python concepts
- [ ] Exception handling
- [ ] Custom exceptions
- [ ] File handling
- [ ] Reading and writing CSV and JSON
- [ ] Iterators and iterables
- [ ] Generators and `yield`
- [ ] Decorators
- [ ] Context managers
- [ ] Regular expressions
- [ ] Type hints
- [ ] Dataclasses
- [ ] Virtual environments
- [ ] Package management with pip
- [ ] `async` and `await`
- [ ] Multithreading vs multiprocessing
- [ ] Python memory management and garbage collection basics

### 📚 Learning resources
- [Harvard CS50P — Introduction to Programming with Python](https://cs50.harvard.edu/python/) — structured beginner-to-intermediate course
- [Python Official Documentation / Tutorial](https://docs.python.org/3/tutorial/) — language concepts and standard library
- [Kaggle Learn — Python](https://www.kaggle.com/learn/python) — interactive exercises
- Practise Python — extra exercises

### 🛠️ Practical assignments
- [ ] Expense tracker using Python and JSON
- [ ] CSV data analyser
- [ ] File organiser
- [ ] API data fetcher
- [ ] Object-oriented employee management program

---

# PART 2 — Mathematics and Statistics for AI

> **Foundation — important for ML understanding.** You don't need advanced mathematics immediately, but you should understand the mathematics behind machine learning.

📁 Folder: `02-math-stats/`

### 2.1 Linear algebra
- [ ] Scalars, vectors and matrices
- [ ] Vector operations
- [ ] Matrix addition and multiplication
- [ ] Dot product
- [ ] Matrix transpose
- [ ] Identity matrix
- [ ] Matrix inverse
- [ ] Vector magnitude and normalization
- [ ] Linear transformations
- [ ] Eigenvalues and eigenvectors (basic understanding)

### 2.2 Probability
- [ ] Basic probability
- [ ] Conditional probability
- [ ] Independent and dependent events
- [ ] Bayes' theorem
- [ ] Random variables
- [ ] Probability distributions
- [ ] Normal distribution
- [ ] Bernoulli and binomial distributions
- [ ] Expected value and variance

### 2.3 Statistics
- [ ] Mean, median and mode
- [ ] Variance and standard deviation
- [ ] Percentiles and quartiles
- [ ] Covariance and correlation
- [ ] Sampling
- [ ] Population vs sample
- [ ] Hypothesis testing
- [ ] P-values and confidence intervals
- [ ] Outliers
- [ ] Statistical significance

### 2.4 Calculus and optimization
- [ ] Functions and graphs
- [ ] Limits
- [ ] Derivatives
- [ ] Partial derivatives
- [ ] Chain rule
- [ ] Gradients
- [ ] Gradient descent
- [ ] Learning rate
- [ ] Loss functions
- [ ] Local and global minima

### 📚 Learning resources
- [3Blue1Brown — Essence of Linear Algebra](https://www.3blue1brown.com/topics/linear-algebra)
- [3Blue1Brown — Essence of Calculus](https://www.3blue1brown.com/topics/calculus)
- [Khan Academy — Statistics and Probability](https://www.khanacademy.org/math/statistics-probability)
- [Seeing Theory — Visual Probability](https://seeing-theory.brown.edu/)
- [StatQuest — Statistics and ML](https://www.youtube.com/@statquest)

**🎯 Expected outcome:** Understand vectors, embeddings, probability, gradients and why ML models learn from data.

---

# PART 3 — Data Analysis and Data Processing

> **Foundation — must complete.** AI applications depend heavily on data. Before building models, learn how to work with datasets.

📁 Folder: `03-data-analysis/`

### 3.1 NumPy
- [ ] NumPy arrays
- [ ] Array creation
- [ ] Indexing and slicing
- [ ] Broadcasting
- [ ] Vectorized operations
- [ ] Reshaping arrays
- [ ] Aggregation functions
- [ ] Random number generation
- [ ] Mathematical operations
- [ ] Working with multidimensional arrays

### 3.2 Pandas
- [ ] Series and DataFrames
- [ ] Reading CSV, Excel and JSON
- [ ] Selecting rows and columns
- [ ] Filtering data
- [ ] Handling missing values
- [ ] Removing duplicates
- [ ] Sorting and grouping
- [ ] `groupby()` and aggregation
- [ ] Merging and joining DataFrames
- [ ] Data type conversion
- [ ] Date and time processing
- [ ] Data cleaning
- [ ] Feature preparation

### 3.3 Data visualization
- [ ] Matplotlib fundamentals
- [ ] Seaborn fundamentals
- [ ] Histograms
- [ ] Scatter plots
- [ ] Bar charts
- [ ] Box plots
- [ ] Correlation heatmaps
- [ ] Distribution analysis
- [ ] Exploratory Data Analysis (EDA)

### 3.4 Working with real-world data
- [ ] Data collection from APIs
- [ ] Web data extraction fundamentals
- [ ] Data validation
- [ ] Data preprocessing
- [ ] Outlier detection
- [ ] Encoding categorical variables
- [ ] Feature scaling
- [ ] Normalization and standardization
- [ ] Handling imbalanced datasets

### 📚 Resources
- NumPy learning resources
- Pandas "Getting started"
- Matplotlib tutorials
- [Kaggle Learn — Pandas](https://www.kaggle.com/learn/pandas)
- [Kaggle Learn — Data Visualization](https://www.kaggle.com/learn/data-visualization)

### 🛠️ Practical project
- [ ] Analyse a real-world **e-commerce dataset** and produce a report covering revenue, customer behaviour, product performance and trends

---

# PART 4 — Machine Learning Fundamentals

> **Core AI knowledge.** This is where you begin learning how machines make predictions from data.

📁 Folder: `04-machine-learning/`

### 4.1 Introduction to Machine Learning
- [ ] What is Machine Learning?
- [ ] AI vs ML vs Deep Learning vs Generative AI
- [ ] Traditional programming vs ML
- [ ] Types of Machine Learning
- [ ] Supervised learning
- [ ] Unsupervised learning
- [ ] Semi-supervised learning
- [ ] Reinforcement learning
- [ ] Training data vs testing data
- [ ] Features and labels
- [ ] Model training
- [ ] Model inference
- [ ] Generalization

### 4.2 Supervised Learning

**Regression algorithms**
- [ ] Simple Linear Regression
- [ ] Multiple Linear Regression
- [ ] Polynomial Regression
- [ ] Ridge Regression
- [ ] Lasso Regression
- [ ] Elastic Net

**Classification algorithms**
- [ ] Logistic Regression
- [ ] K-Nearest Neighbors
- [ ] Decision Trees
- [ ] Random Forest
- [ ] Support Vector Machines
- [ ] Naive Bayes
- [ ] Gradient Boosting
- [ ] XGBoost

### 4.3 Unsupervised Learning
- [ ] K-Means Clustering
- [ ] Hierarchical Clustering
- [ ] DBSCAN
- [ ] Principal Component Analysis (PCA)
- [ ] Dimensionality reduction
- [ ] Anomaly detection
- [ ] Association rule learning

### 4.4 Model evaluation
- [ ] Train/test split
- [ ] Cross-validation
- [ ] Accuracy
- [ ] Precision
- [ ] Recall
- [ ] F1-score
- [ ] Confusion matrix
- [ ] ROC curve
- [ ] AUC
- [ ] Mean Absolute Error
- [ ] Mean Squared Error
- [ ] Root Mean Squared Error
- [ ] R-squared

### 4.5 Model optimization
- [ ] Overfitting and underfitting
- [ ] Bias-variance trade-off
- [ ] Regularization
- [ ] Hyperparameter tuning
- [ ] Grid Search
- [ ] Random Search
- [ ] Cross-validation
- [ ] Feature selection
- [ ] Feature engineering
- [ ] Class imbalance handling

### 4.6 Scikit-learn
Implement the complete ML workflow in Python:
- [ ] Loading datasets
- [ ] Preprocessing
- [ ] Building pipelines
- [ ] Training models
- [ ] Evaluating models
- [ ] Saving models
- [ ] Loading trained models
- [ ] Making predictions
- [ ] Hyperparameter optimization

### 📚 Resources
**Primary learning**
- [Kaggle — Intro to Machine Learning](https://www.kaggle.com/learn/intro-to-machine-learning)
- [Kaggle — Intermediate Machine Learning](https://www.kaggle.com/learn/intermediate-machine-learning)
- [Scikit-learn official user guide](https://scikit-learn.org/stable/user_guide.html)

**Visual explanations**
- [StatQuest YouTube](https://www.youtube.com/@statquest)
- [3Blue1Brown YouTube](https://www.youtube.com/@3blue1brown)

### 🛠️ Projects to build
> For every project, implement the full pipeline: **data cleaning → feature engineering → model training → evaluation → prediction**.

- [ ] House Price Prediction
- [ ] Customer Churn Prediction
- [ ] Loan Approval Prediction
- [ ] Customer Segmentation
- [ ] Product Recommendation System

---

# PART 5 — Deep Learning and Neural Networks

> **Important for advanced AI and ML roles.** Understand how neural networks learn and how deep learning models are built.

📁 Folder: `05-deep-learning/`

### 5.1 Neural network fundamentals
- [ ] What is a neural network?
- [ ] Biological vs artificial neurons
- [ ] Perceptron
- [ ] Input, hidden and output layers
- [ ] Weights and biases
- [ ] Activation functions
- [ ] Sigmoid
- [ ] ReLU
- [ ] Tanh
- [ ] Softmax
- [ ] Forward propagation
- [ ] Backpropagation
- [ ] Loss functions
- [ ] Gradient descent
- [ ] Optimizers: SGD, Adam and RMSprop
- [ ] Learning rate
- [ ] Epochs and batch size

### 5.2 Deep learning architectures
- [ ] Artificial Neural Networks (ANN)
- [ ] Convolutional Neural Networks (CNN)
- [ ] Recurrent Neural Networks (RNN)
- [ ] Long Short-Term Memory (LSTM)
- [ ] Gated Recurrent Units (GRU)
- [ ] Autoencoders
- [ ] Generative Adversarial Networks (GANs)
- [ ] Attention mechanisms
- [ ] Transformer architecture

### 5.3 PyTorch
- [ ] Tensors
- [ ] Tensor operations
- [ ] Autograd
- [ ] Computational graphs
- [ ] Building neural networks
- [ ] `nn.Module`
- [ ] Loss functions
- [ ] Optimizers
- [ ] DataLoaders
- [ ] Training loops
- [ ] Validation
- [ ] Saving and loading checkpoints
- [ ] GPU and CUDA fundamentals

### 📚 Resources
- Deep Learning Specialization (DeepLearning.AI)
- [PyTorch — Learn the Basics](https://pytorch.org/tutorials/beginner/basics/intro.html)
- [3Blue1Brown — Neural Networks](https://www.3blue1brown.com/topics/neural-networks)
- [Dive into Deep Learning](https://d2l.ai/)

### 🛠️ Projects
- [ ] Handwritten Digit Recognition using MNIST
- [ ] Image Classification
- [ ] Basic Neural Network for Customer Churn
- [ ] Sentiment Classification using an LSTM

> 💡 You don't need to master every architecture before moving into GenAI. Understand the fundamentals and implement **at least one neural network yourself**.

---

# PART 6 — Generative AI and LLM Fundamentals

> **Major career specialization.** One of the most important sections of this roadmap.

📁 Folder: `06-genai-llm/`

### 6.1 Understanding Large Language Models
- [ ] What is Generative AI?
- [ ] What is an LLM?
- [ ] How LLMs generate text
- [ ] Pre-training vs fine-tuning
- [ ] Parameters and model size
- [ ] Tokens and tokenization
- [ ] Context windows
- [ ] Vocabulary
- [ ] Next-token prediction
- [ ] Temperature
- [ ] Top-k sampling
- [ ] Top-p sampling
- [ ] System prompts and user prompts
- [ ] Inference
- [ ] Hallucinations
- [ ] Model limitations

### 6.2 Transformer architecture
*Study this carefully.*
- [ ] Encoder and decoder architecture
- [ ] Self-attention
- [ ] Multi-head attention
- [ ] Query, Key and Value
- [ ] Positional encoding
- [ ] Feed-forward networks
- [ ] Residual connections
- [ ] Layer normalization
- [ ] Masked attention
- [ ] Encoder-only models
- [ ] Decoder-only models
- [ ] Encoder-decoder models

Understand the difference between:
- [ ] BERT
- [ ] GPT
- [ ] T5
- [ ] Llama
- [ ] Claude
- [ ] Gemini

### 6.3 Embeddings and semantic search
- [ ] What are embeddings?
- [ ] Text embeddings
- [ ] Sentence embeddings
- [ ] Embedding dimensions
- [ ] Cosine similarity
- [ ] Euclidean distance
- [ ] Dot product
- [ ] Semantic similarity
- [ ] Dense retrieval
- [ ] Sparse retrieval
- [ ] Vector search
- [ ] Similarity thresholds
- [ ] Embedding model selection

### 6.4 Prompt engineering
- [ ] Zero-shot prompting
- [ ] Few-shot prompting
- [ ] Chain-of-thought concepts
- [ ] Role prompting
- [ ] Contextual prompting
- [ ] Structured prompting
- [ ] Output formatting
- [ ] JSON outputs
- [ ] Prompt templates
- [ ] Prompt chaining
- [ ] Prompt injection
- [ ] System prompt design
- [ ] Prompt versioning
- [ ] Prompt evaluation

### 6.5 LLM APIs and model providers
Providers:
- [ ] OpenAI APIs
- [ ] Anthropic APIs
- [ ] Google Gemini APIs
- [ ] Hugging Face models
- [ ] AWS Bedrock
- [ ] Open-source models

Concepts:
- [ ] API authentication
- [ ] Sending messages
- [ ] Model parameters
- [ ] Streaming responses
- [ ] Structured outputs
- [ ] Tool/function calling
- [ ] Error handling
- [ ] Rate limits
- [ ] Retries
- [ ] Token usage and billing

### 📚 Resources
- [Hugging Face Courses](https://huggingface.co/learn) — Transformers, NLP and model usage
- [DeepLearning.AI Short Courses](https://www.deeplearning.ai/short-courses/) — prompt engineering and LLM application development
- 3Blue1Brown — visual Transformer explanations
- OpenAI API documentation
- [Anthropic documentation](https://docs.claude.com) — Claude API
- Gemini API documentation

### 🛠️ Practical assignment
- [ ] Build a Python application that accepts a question, calls an LLM API and returns a **structured JSON response with proper error handling**

---

# PART 7 — Retrieval-Augmented Generation (RAG)

> **Essential GenAI engineering skill.** RAG is particularly important for enterprise AI applications because it lets an LLM answer using external knowledge sources.

📁 Folder: `07-rag/`

### 7.1 RAG fundamentals
- [ ] What is RAG?
- [ ] Why do we need RAG?
- [ ] RAG vs fine-tuning
- [ ] RAG architecture
- [ ] Offline ingestion vs online retrieval
- [ ] Document ingestion pipelines
- [ ] Knowledge sources
- [ ] Retrieval and generation

### 7.2 Document processing
- [ ] PDF loading
- [ ] DOCX processing
- [ ] TXT and CSV processing
- [ ] HTML processing
- [ ] OCR for scanned documents
- [ ] Metadata extraction
- [ ] Document cleaning
- [ ] Duplicate detection

### 7.3 Chunking strategies
- [ ] Fixed-size chunking
- [ ] Recursive character splitting
- [ ] Sentence-based chunking
- [ ] Semantic chunking
- [ ] Parent-child chunking
- [ ] Document structure-aware chunking
- [ ] Chunk overlap
- [ ] Chunk size optimization
- [ ] Metadata-based filtering

### 7.4 Embedding and vector databases
Technologies:
- [ ] FAISS
- [ ] Chroma
- [ ] Pinecone
- [ ] Weaviate
- [ ] Qdrant
- [ ] Amazon OpenSearch

Topics:
- [ ] Vector indexing
- [ ] Similarity search
- [ ] Approximate nearest neighbours
- [ ] Metadata filtering
- [ ] Index creation
- [ ] Index updates
- [ ] Index persistence
- [ ] Vector database scaling

### 7.5 Retrieval strategies
- [ ] Dense retrieval
- [ ] Sparse retrieval
- [ ] BM25
- [ ] Hybrid search
- [ ] Metadata filtering
- [ ] Query rewriting
- [ ] Multi-query retrieval
- [ ] Contextual retrieval
- [ ] Reranking
- [ ] Top-K retrieval
- [ ] Similarity thresholds

### 7.6 Advanced RAG
- [ ] Parent document retrieval
- [ ] Contextual compression
- [ ] Multi-hop retrieval
- [ ] Query decomposition
- [ ] HyDE
- [ ] Graph RAG fundamentals
- [ ] Agentic RAG
- [ ] Knowledge graphs
- [ ] Retrieval evaluation

### 7.7 RAG evaluation
- [ ] Retrieval precision
- [ ] Retrieval recall
- [ ] Context relevance
- [ ] Faithfulness
- [ ] Answer relevance
- [ ] Groundedness
- [ ] RAGAS
- [ ] Golden datasets
- [ ] Human evaluation
- [ ] Latency and cost measurement

> 🔐 **Note:** For enterprise RAG, also consider fine-grained authorization (who is allowed to retrieve which documents) — see Part 12 (tenant isolation, secure ingestion).

### 📚 Resources
- LangChain documentation
- LlamaIndex documentation
- Chroma documentation
- FAISS documentation
- Ragas evaluation framework
- Pinecone Learning Centre

### 🛠️ Project: Enterprise Document Intelligence Assistant
Build an application that accepts company documents and answers questions **with citations**.

- [ ] Document ingestion
- [ ] Chunking
- [ ] Embeddings
- [ ] Vector search
- [ ] Retrieval
- [ ] Generation
- [ ] Source citations
- [ ] Evaluation

> ⭐ This should become one of your strongest portfolio projects.

---

# PART 8 — LangChain, LangGraph and AI Agents

> **Essential for modern GenAI applications.** Once you understand LLMs and RAG, learn to build applications that make decisions, use tools and execute multi-step workflows.

📁 Folder: `08-agents-langgraph-mcp/`

### 8.1 LangChain
- [ ] What is LangChain?
- [ ] LangChain architecture
- [ ] Chat models
- [ ] Prompt templates
- [ ] Output parsers
- [ ] Document loaders
- [ ] Text splitters
- [ ] Embeddings
- [ ] Retrievers
- [ ] Chains
- [ ] Runnable interfaces
- [ ] LCEL (LangChain Expression Language)
- [ ] Tool integration
- [ ] Conversation history
- [ ] Memory concepts
- [ ] Error handling

### 8.2 AI Agents
- [ ] What is an AI agent?
- [ ] Traditional chatbot vs AI agent
- [ ] Agent architecture
- [ ] Agent reasoning and action loops
- [ ] Tools and tool calling
- [ ] Function calling
- [ ] Tool selection
- [ ] Structured outputs
- [ ] Agent state
- [ ] Short-term and long-term memory
- [ ] Agent planning
- [ ] Human-in-the-loop
- [ ] Agent termination conditions
- [ ] Agent error handling
- [ ] Agent observability

### 8.3 LangGraph
*This deserves separate attention.*
- [ ] What is LangGraph?
- [ ] Graph-based workflows
- [ ] StateGraph
- [ ] Nodes and edges
- [ ] Conditional edges
- [ ] State management
- [ ] Reducers
- [ ] Checkpointing
- [ ] Persistence
- [ ] Interrupts
- [ ] Human approval workflows
- [ ] Subgraphs
- [ ] Parallel execution
- [ ] Cycles
- [ ] Multi-agent orchestration

### 8.4 Multi-agent systems
- [ ] Single-agent vs multi-agent systems
- [ ] Supervisor architecture
- [ ] Sequential agents
- [ ] Parallel agents
- [ ] Hierarchical agents
- [ ] Agent communication
- [ ] Task delegation
- [ ] Shared state
- [ ] Agent coordination
- [ ] Failure recovery
- [ ] Evaluation of agent workflows

### 8.5 Model Context Protocol (MCP)
- [ ] What is MCP?
- [ ] Why MCP exists
- [ ] MCP architecture
- [ ] MCP host, client and server
- [ ] Tools
- [ ] Resources
- [ ] Prompts
- [ ] JSON-RPC fundamentals
- [ ] MCP transports
- [ ] Local and remote MCP servers
- [ ] Authentication and authorization
- [ ] Building a basic MCP server
- [ ] Connecting an AI application to MCP tools
- [ ] Security considerations

### 8.6 Agentic design patterns
- [ ] Routing
- [ ] Prompt chaining
- [ ] Parallelization
- [ ] Orchestrator-worker
- [ ] Evaluator-optimizer
- [ ] Reflection
- [ ] Tool-use loops
- [ ] Planning and execution
- [ ] Human approval
- [ ] Workflow vs autonomous agent

### 8.7 Guardrails and reliability
- [ ] Input validation
- [ ] Output validation
- [ ] Prompt injection protection
- [ ] Sensitive data handling
- [ ] Content moderation
- [ ] Tool permission restrictions
- [ ] Retry strategies
- [ ] Timeouts
- [ ] Maximum iteration limits
- [ ] Fallback models
- [ ] Audit logging

### 📚 Resources
- LangChain Academy — hands-on courses
- LangGraph documentation — agent workflows
- Hugging Face Agents Course — agent fundamentals
- MCP official documentation — concepts and implementation
- Anthropic — *Building Effective Agents* — agent design principles

### 🛠️ Projects to build
- [ ] AI research assistant
- [ ] AI customer support agent
- [ ] Multi-agent code review assistant
- [ ] Agent that queries a database using approved tools
- [ ] MCP-powered assistant that interacts with external services

---

# PART 9 — Backend Development for AI Applications

> **Must complete for AI engineering jobs.** An AI engineer is also a software developer. You must know how to expose AI functionality through reliable backend services.

📁 Folder: `09-backend-fastapi/`

### 9.1 FastAPI
- [ ] Introduction to FastAPI
- [ ] ASGI fundamentals
- [ ] Creating applications
- [ ] API routes
- [ ] GET, POST, PUT, PATCH and DELETE
- [ ] Path parameters
- [ ] Query parameters
- [ ] Request bodies
- [ ] Pydantic models
- [ ] Request validation
- [ ] Response models
- [ ] HTTP status codes
- [ ] Exception handling
- [ ] Dependency injection
- [ ] Middleware
- [ ] CORS
- [ ] Authentication
- [ ] JWT
- [ ] OAuth2 basics
- [ ] File uploads
- [ ] Background tasks
- [ ] Async endpoints
- [ ] API documentation with Swagger
- [ ] Testing with pytest
- [ ] Application configuration

### 9.2 REST API fundamentals
- [ ] REST architecture
- [ ] HTTP methods
- [ ] HTTP headers
- [ ] Request and response lifecycle
- [ ] JSON
- [ ] Status codes
- [ ] Statelessness
- [ ] Idempotency
- [ ] Pagination
- [ ] Filtering
- [ ] Sorting
- [ ] API versioning
- [ ] Rate limiting
- [ ] Authentication vs authorization
- [ ] API security

### 9.3 Database fundamentals

**SQL and relational databases**
- [ ] Tables and relationships
- [ ] Primary keys and foreign keys
- [ ] Joins
- [ ] Subqueries
- [ ] Aggregate functions
- [ ] Indexes
- [ ] Transactions
- [ ] ACID properties
- [ ] Normalization
- [ ] Query optimization
- [ ] Connection pooling

**Databases for AI applications**
- [ ] PostgreSQL
- [ ] JSONB
- [ ] pgvector
- [ ] Redis
- [ ] MongoDB fundamentals
- [ ] Vector database integration

### 9.4 Software engineering practices
- [ ] Clean code
- [ ] SOLID principles
- [ ] Modular architecture
- [ ] Design patterns
- [ ] Logging
- [ ] Unit testing
- [ ] Integration testing
- [ ] Dependency management
- [ ] Environment variables
- [ ] Secrets management
- [ ] Configuration management
- [ ] Git branching and pull requests
- [ ] Code reviews

### 📚 Resources
- [FastAPI official tutorial](https://fastapi.tiangolo.com/tutorial/)
- Pydantic documentation
- PostgreSQL tutorial
- SQLBolt
- Pytest documentation
- Redis documentation

### 🛠️ Project
- [ ] Build an **AI-powered backend** with FastAPI, PostgreSQL, authentication, document upload and LLM integration

---

# PART 10 — MLOps and AI Application Deployment

> **Important for production engineering.** Building a model or calling an LLM is only one part of the job. You should know how to deploy, monitor and maintain AI systems.

📁 Folder: `10-mlops-deployment/`

### 10.1 Docker
- [ ] What is containerization?
- [ ] Containers vs virtual machines
- [ ] Docker architecture
- [ ] Docker images
- [ ] Docker containers
- [ ] Dockerfile
- [ ] Docker commands
- [ ] Docker Compose
- [ ] Environment variables
- [ ] Container networking
- [ ] Persistent volumes
- [ ] Container registries
- [ ] Multi-stage builds
- [ ] Container security

### 10.2 CI/CD
- [ ] What is CI/CD?
- [ ] Continuous Integration
- [ ] Continuous Delivery
- [ ] Continuous Deployment
- [ ] GitHub Actions
- [ ] Workflow files
- [ ] Jobs and steps
- [ ] Build pipelines
- [ ] Testing automation
- [ ] Docker image builds
- [ ] Deployment automation
- [ ] Secrets in CI/CD
- [ ] Rollbacks

### 10.3 ML model lifecycle
- [ ] Experiment tracking
- [ ] Dataset versioning
- [ ] Model versioning
- [ ] Model registry
- [ ] Model deployment
- [ ] Model serving
- [ ] Batch inference
- [ ] Real-time inference
- [ ] Model monitoring
- [ ] Model drift
- [ ] Data drift
- [ ] Concept drift
- [ ] Model retraining
- [ ] Reproducibility

### 10.4 LLMOps
*Learn this separately from traditional MLOps.*
- [ ] Prompt versioning
- [ ] Model version management
- [ ] LLM evaluation pipelines
- [ ] Token usage tracking
- [ ] Latency tracking
- [ ] Cost monitoring
- [ ] Trace collection
- [ ] Prompt and response logging
- [ ] RAG evaluation
- [ ] Agent execution tracing
- [ ] Production feedback loops
- [ ] Regression testing for prompts
- [ ] Model fallback strategies

### 10.5 Monitoring and observability
- [ ] Application logs
- [ ] Metrics
- [ ] Distributed tracing
- [ ] Error tracking
- [ ] Latency monitoring
- [ ] Throughput
- [ ] Resource utilization
- [ ] Model performance monitoring
- [ ] Alerting
- [ ] Dashboards

### 📚 Resources
- Docker "Getting Started"
- GitHub Actions documentation
- MLflow
- Evidently AI
- LangSmith
- OpenTelemetry

### 🛠️ Practical assignment
- [ ] Take your RAG application → **containerize it → automate tests → deploy it → add logging, tracing and cost monitoring**

---

# PART 11 — AWS for AI Engineering

> **Your existing advantage.** You already know AWS, so skip beginner cloud material. Focus on AI-specific architectures and production use cases.

📁 Folder: `11-aws-for-ai/`

### 11.1 Generative AI on AWS — Amazon Bedrock
- [ ] Foundation models
- [ ] Bedrock Runtime
- [ ] Converse API
- [ ] Model invocation
- [ ] Streaming inference
- [ ] Prompt management
- [ ] Knowledge Bases
- [ ] Guardrails
- [ ] Agents for Amazon Bedrock
- [ ] Model evaluation
- [ ] Provisioned Throughput
- [ ] Model access and IAM permissions
- [ ] Cost optimization

### 11.2 AWS AI infrastructure
- [ ] Amazon SageMaker AI
- [ ] Training jobs
- [ ] Processing jobs
- [ ] Model registry
- [ ] Endpoints
- [ ] Batch transform
- [ ] SageMaker Pipelines
- [ ] Model Monitor
- [ ] Feature Store
- [ ] Clarify
- [ ] Hyperparameter tuning
- [ ] Model deployment

### 11.3 Serverless AI architecture
- [ ] Amazon S3
- [ ] AWS Lambda
- [ ] API Gateway
- [ ] DynamoDB
- [ ] EventBridge
- [ ] Step Functions
- [ ] SQS
- [ ] SNS
- [ ] CloudWatch
- [ ] IAM
- [ ] Secrets Manager

### 11.4 AWS architecture patterns
- [ ] Serverless RAG application
- [ ] Event-driven document ingestion
- [ ] Asynchronous AI processing
- [ ] Batch LLM processing
- [ ] Model inference endpoints
- [ ] Scalable AI APIs
- [ ] Monitoring and failure handling
- [ ] Cost-efficient model selection
- [ ] High availability and security

### 📚 Resources
- Amazon Bedrock documentation
- Amazon SageMaker documentation
- AWS Skill Builder
- AWS Workshops
- AWS Architecture Center

### 🛠️ Project
- [ ] Deploy your **Enterprise RAG Assistant** using AWS services, with proper access controls, monitoring and cost tracking

---

# PART 12 — AI Security, Responsible AI and Evaluation

> **Important production knowledge.** A working AI application is not necessarily a safe or reliable one.

📁 Folder: `12-security-evaluation/`

### 12.1 AI security
- [ ] Prompt injection
- [ ] Indirect prompt injection
- [ ] Data leakage
- [ ] Sensitive information exposure
- [ ] Insecure tool execution
- [ ] Excessive agent permissions
- [ ] Unsafe output handling
- [ ] API key protection
- [ ] Rate limiting
- [ ] Authentication and authorization
- [ ] Secure document ingestion
- [ ] Tenant isolation

### 12.2 Responsible AI
- [ ] Bias and fairness
- [ ] Explainability
- [ ] Transparency
- [ ] Privacy
- [ ] Accountability
- [ ] Human oversight
- [ ] Responsible model usage
- [ ] Data governance

### 12.3 AI evaluation
- [ ] Model accuracy
- [ ] Answer relevance
- [ ] Faithfulness
- [ ] Groundedness
- [ ] Retrieval quality
- [ ] Hallucination detection
- [ ] Benchmark datasets
- [ ] Human evaluation
- [ ] Automated evaluation
- [ ] Regression testing
- [ ] LLM-as-a-judge limitations

### 📚 Resources
- [OWASP Top 10 for LLM Applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/)
- NIST AI Risk Management Framework
- Ragas
- OpenAI Evals guide

---

# PART 13 — System Design for AI Applications

> Useful for moving from basic application development to stronger engineering roles.

📁 Folder: `13-system-design/`

### 13.1 Traditional system design
- [ ] Client-server architecture
- [ ] Monolith vs microservices
- [ ] Load balancing
- [ ] Horizontal vs vertical scaling
- [ ] Caching
- [ ] Redis
- [ ] Database indexing
- [ ] SQL vs NoSQL
- [ ] Message queues
- [ ] Event-driven architecture
- [ ] API gateways
- [ ] Rate limiting
- [ ] Fault tolerance
- [ ] High availability
- [ ] Distributed systems fundamentals
- [ ] CAP theorem
- [ ] Consistency
- [ ] Scalability

### 13.2 AI-specific system design
- [ ] Design an LLM-powered chatbot
- [ ] Design a document processing pipeline
- [ ] Design a scalable RAG system
- [ ] Design a vector search service
- [ ] Design an AI customer support platform
- [ ] Design a multi-agent application
- [ ] Design an LLM API gateway
- [ ] Design an AI evaluation platform
- [ ] Design a recommendation system
- [ ] Design a model inference service

### 13.3 AI performance and cost optimization
- [ ] Prompt compression
- [ ] Context optimization
- [ ] Semantic caching
- [ ] Model routing
- [ ] Small vs large models
- [ ] Batch inference
- [ ] Streaming
- [ ] Parallel processing
- [ ] Token budgeting
- [ ] Retrieval optimization
- [ ] Embedding cost management
- [ ] Latency optimization
- [ ] Throughput optimization

### 📚 Resources
- System Design Primer
- ByteByteGo
- Hello Interview
- Gaurav Sen

---

# PART 14 — Projects and Practical Implementation

📁 Folder: `14-projects/`

> ⚠️ **Don't build all five.** Four incomplete projects help less than **two or three production-quality applications**.

| Project | Uniqueness | Engineering depth | Measurable results |
|---------|-----------|-------------------|--------------------|
| SignalSleuth | Very high | Very high | Excellent |
| CloudSpend Detective | High | High | Excellent |
| SchemaGuard | Very high | Very high | Excellent |
| EvidenceLens | Medium-high | High | Excellent |
| AccessGraph | Very high | High | Excellent |

**Project tracker**
- [ ] 1. SignalSleuth ⭐ (top recommendation)
- [ ] 2. CloudSpend Detective
- [ ] 3. SchemaGuard
- [ ] 4. EvidenceLens
- [ ] 5. AccessGraph

---

## 1. SignalSleuth — AI-powered ML incident investigator
**⭐ My top recommendation · Strong resume metrics**

**Problem:** A company has deployed 20 ML models. Suddenly one starts making inaccurate predictions. The engineering team needs to figure out what went wrong. Your application investigates the incident automatically.

**How it works**
1. Monitor incoming model predictions
2. Detect unusual prediction patterns and data drift
3. Collect application logs, model metrics and pipeline events
4. Retrieve relevant historical incidents and troubleshooting documentation
5. An AI investigator identifies possible causes
6. Generate an evidence-backed incident report
7. Recommend remediation steps, **requiring human approval before execution**

**Example scenario:** A loan approval model suddenly starts rejecting more applicants. Your system might identify:
- A change in the incoming data distribution
- A missing or incorrectly transformed feature
- A recent model deployment
- A similar historical incident

It then generates an investigation report explaining which evidence supports each possible cause.

**Technology stack**

| Component | Technology |
|-----------|------------|
| ML monitoring | Python, Pandas, Evidently |
| ML models | Scikit-learn |
| Backend | FastAPI |
| AI investigation | AWS Bedrock |
| Knowledge retrieval | OpenSearch / FAISS |
| Storage | S3, PostgreSQL |
| Monitoring | CloudWatch |
| Deployment | Docker, AWS |

**Metrics to measure**

| Metric | What it demonstrates |
|--------|---------------------|
| Incident detection precision | How many alerts were actually valid |
| Incident detection recall | How many injected incidents were detected |
| Root-cause accuracy | How often the correct cause was identified |
| Retrieval Recall@5 | Whether relevant historical incidents were retrieved |
| Investigation time | Time saved compared with manual investigation |
| Cost per investigation | Cost of using the AI system |

**The interesting part:** Create a controlled benchmark of **100–200 simulated incidents** (data drift, missing features, schema changes, model degradation). Compare manual vs AI-assisted investigation. That gives you real, reproducible metrics instead of made-up claims.

---

## 2. CloudSpend Detective — AI cloud cost anomaly investigator
**Very practical business use case**

**Problem:** Companies spend thousands of dollars on cloud infrastructure. Sometimes costs suddenly increase, but engineers don't immediately know why. Build an AI system that investigates unexpected cloud spending.

**How it works**
1. Ingest AWS billing and usage data
2. Categorize costs by service, account, environment and resource
3. Detect unusual spending patterns
4. Compare current usage against historical baselines
5. Retrieve AWS documentation and internal cost policies
6. Generate an explanation for the cost increase
7. Recommend cost-saving actions
8. Estimate potential savings before approval

**Example:** Monthly EC2 costs increased by 38%. The system discovers increased instance hours, instances running outside business hours, and unexpected resource usage in a development environment — and produces an evidence-backed report with estimated savings.

**Technology stack:** Python, Pandas, Scikit-learn · AWS Cost and Usage Reports · AWS Bedrock · S3, Athena · FastAPI · PostgreSQL · Streamlit or React · Docker

**Metrics to measure**
- Cost anomaly detection precision and recall
- Average time to identify the source of an anomaly
- Estimated savings identified
- Percentage of recommendations supported by billing evidence
- Average investigation cost

**Why it's different:** Combines traditional ML anomaly detection with GenAI explanations — not another chatbot that recommends generic AWS cost optimizations.

---

## 3. SchemaGuard — AI-powered data pipeline failure investigator
**Strong backend + ML engineering project**

**Problem:** A data pipeline that worked yesterday suddenly fails today. A column disappeared, a data type changed, duplicate records appeared, or the incoming format changed. Build a system that detects and investigates these problems.

**Features**
- Upload CSV, JSON or Parquet datasets
- Automatically infer schemas
- Define data contracts
- Detect schema changes
- Detect missing values and duplicate records
- Identify distribution changes
- Trace failures to pipeline stages
- Use an LLM to explain the failure
- Generate a suggested fix
- Maintain historical incident records

**Example**

Yesterday's dataset:
```json
{ "customer_id": 101, "age": 25, "purchase_amount": 500 }
```
Today's dataset:
```json
{ "customer_id": "101", "age": 25, "purchase_amount": null }
```
The system detects that `customer_id` changed from integer to string, `purchase_amount` contains a missing value, and the dataset violates its existing data contract. It explains the impact and suggests a correction.

**Technology stack:** Python, Pandas, Great Expectations or Pandera, FastAPI, PostgreSQL, AWS S3, Bedrock, Docker

**Metrics**
- Schema violation detection accuracy
- Data quality issue detection precision and recall
- Time to identify pipeline failures
- Percentage of generated fixes that pass validation
- False-positive alert rate

**Why it's different:** Demonstrates data engineering, backend development, AI reasoning and practical ML monitoring in one application.

---

## 4. EvidenceLens — AI research and fact-verification assistant

**Problem:** People use AI to research topics, but AI can produce unsupported claims, outdated information and misleading summaries. Build a research assistant that doesn't simply generate answers — it **checks the evidence behind them**.

**How it works**
1. User submits a research question
2. The planner breaks it into smaller questions
3. Research agents collect relevant sources
4. The system extracts individual claims
5. Each claim is matched against supporting or contradicting evidence
6. Sources are scored for relevance and reliability
7. The final report includes citations and uncertainty indicators
8. Human approval is required before exporting the report

**Example:** User asks *"Compare the advantages and limitations of RAG and fine-tuning for enterprise applications."* The report contains separate claims, supporting sources, contradictory evidence, publication dates, confidence levels and missing-evidence warnings.

**Technology stack:** Python, LangGraph, FastAPI, LLM APIs, PostgreSQL, vector database, MCP, React

**Metrics**
- Citation accuracy
- Claim support rate
- Unsupported claim rate
- Retrieval precision and recall
- Research completion time
- Human reviewer acceptance rate

**Why it's different:** Instead of another multi-agent research demo, it focuses on evidence quality and verifiability.

---

## 5. AccessGraph — AI-powered permission and access-risk analyzer
**Unusual enterprise use case**

**Problem:** In large organizations, employees and applications have access to many resources, and some permissions may be unnecessary or overly broad. Build a system that analyzes access policies and explains potential security risks.

**Features**
- Upload IAM policies and access configurations
- Parse permissions and resources
- Build a permission relationship graph
- Identify wildcard permissions
- Detect excessive access
- Identify risky combinations of permissions
- Explain risks using an LLM
- Recommend least-privilege policy changes
- Compare the original and proposed policies
- Require human approval before changes

**Example:** A developer has access to all S3 buckets but only needs one project bucket. The system identifies the excessive permission and generates a more restrictive policy.

**Technology stack:** Python, AWS IAM policy documents, NetworkX, FastAPI, AWS Bedrock, PostgreSQL, React

**Metrics**
- Risk detection precision and recall
- Excessive permissions identified
- Percentage of generated policies passing validation
- Policy analysis latency
- Reduction in permissions in controlled test cases

Combines AI engineering with cloud security.

---

## 📈 How to get resume-worthy metrics

**Don't just build features. Build a benchmark into your projects.**

For SignalSleuth, create a dataset of ~150 simulated incidents. After running experiments you might see results like:
- 92% incident detection precision
- 87% incident detection recall
- 30% reduction in average investigation time
- 85% retrieval Recall@5

> These are **examples** of what you could report — not claims to put on a resume before measuring them.

### Example resume entry (fill in after you've actually built and evaluated it)

**SignalSleuth – AI-Powered ML Incident Investigation Platform**
*Python, Scikit-learn, AWS Bedrock, FastAPI, OpenSearch, PostgreSQL, Docker*

- Developed an AI-powered ML monitoring and incident investigation platform that detects data drift, model degradation and pipeline failures.
- Implemented an evidence-based RAG investigation workflow to correlate model metrics, application logs and historical incidents.
- Evaluated the platform against **[N] simulated incidents**, achieving **[X]% detection precision**, **[Y]% recall** and **[Z]% reduction in investigation time** compared with the baseline.
- Built automated evaluation and monitoring for retrieval quality, investigation latency and cost per incident.

*Replace bracketed numbers with your actual experimental results.*

## 🏭 Make your projects look like real products

Regardless of which project you choose, include:

- [ ] Proper GitHub repository and architecture diagram
- [ ] Clean Python package structure rather than one large notebook
- [ ] REST APIs with FastAPI and input validation
- [ ] Database schema and persistent storage
- [ ] Authentication and authorization
- [ ] Dockerized deployment
- [ ] Unit and integration tests
- [ ] CI/CD pipeline
- [ ] Logging, monitoring and error handling
- [ ] Evaluation dataset and reproducible benchmark
- [ ] Live demo or recorded walkthrough
- [ ] README explaining architecture, trade-offs and limitations

> ⭐ **Strongest recommendation: SignalSleuth.** It shows you can build, evaluate, monitor and operate an AI-powered engineering system — not just call an LLM API. It also complements your existing **AWS Sentiment Insights** project rather than rebuilding the same idea with a chatbot attached.

### Per-project README template

```markdown
# Project Name
One-line problem statement.

## Architecture            (diagram)
## Tech stack
## Setup & run             (docker compose up)
## API overview
## Evaluation & benchmark  (dataset, method, results)
## Trade-offs & limitations
## Future improvements
```

---

# PART 15 — Technical Interview Syllabus

> You should eventually be able to explain the following **without depending on tutorials**.

📁 Folder: `15-interview-prep/`

| Area | Interview topics | Done |
|------|------------------|------|
| Python | OOP, decorators, generators, GIL, async, memory management | [ ] |
| ML | Algorithms, overfitting, regularization, evaluation metrics | [ ] |
| Deep Learning | Neural networks, backpropagation, CNN, Transformers | [ ] |
| LLM | Tokens, attention, context window, inference, hallucination | [ ] |
| RAG | Chunking, embeddings, retrieval, reranking, evaluation | [ ] |
| Agents | Tool calling, state, planning, orchestration, MCP | [ ] |
| Backend | REST APIs, FastAPI, SQL, authentication, testing | [ ] |
| Cloud | AWS Bedrock, Lambda, S3, SageMaker, IAM | [ ] |
| MLOps | Docker, CI/CD, model deployment, monitoring | [ ] |
| System Design | Scalability, caching, queues, fault tolerance, AI architecture | [ ] |

**Practise explaining your own projects:**
- [ ] Why did you choose a particular technology?
- [ ] What alternatives did you consider?
- [ ] What challenges did you face?
- [ ] How did you debug failures?
- [ ] How would you scale the application?
- [ ] How would you improve reliability?
- [ ] How would you optimize costs?

---

# PART 16 — Optional Specializations

> After completing the core syllabus, explore these based on the job descriptions you encounter.

📁 Folder: `16-specializations/`

### Computer Vision
- [ ] Image classification
- [ ] Object detection
- [ ] Image segmentation
- [ ] YOLO
- [ ] OpenCV
- [ ] Vision Transformers

Resource: Ultralytics documentation

### Advanced MLOps
- [ ] Kubeflow
- [ ] MLflow
- [ ] Kubernetes
- [ ] Feature stores
- [ ] Model registries
- [ ] Automated retraining

Resource: Kubeflow documentation

### Recommendation Systems
- [ ] Collaborative filtering
- [ ] Content-based filtering
- [ ] Matrix factorization
- [ ] Ranking systems
- [ ] Personalization

Resource: Google recommendation systems guide

### Advanced LLM Engineering
- [ ] Fine-tuning
- [ ] LoRA and QLoRA
- [ ] Quantization
- [ ] PEFT
- [ ] Hugging Face Transformers
- [ ] vLLM and model serving

Resource: Hugging Face PEFT

---

# ✅ Master Checklist

Self-paced: complete a subject when you feel comfortable with it, not because a particular week has arrived.

### 1. Python Programming
- [ ] Python syntax and data types
- [ ] Collections and comprehensions
- [ ] Functions and modular programming
- [ ] OOP and advanced OOP
- [ ] Exceptions and file handling
- [ ] Generators, decorators and iterators
- [ ] Async programming and concurrency
- [ ] Virtual environments and package management

### 2. Mathematics and Statistics
- [ ] Linear algebra
- [ ] Probability and distributions
- [ ] Descriptive and inferential statistics
- [ ] Calculus and derivatives
- [ ] Gradient descent and optimization

### 3. Data Engineering Foundations
- [ ] NumPy
- [ ] Pandas
- [ ] Data cleaning and preprocessing
- [ ] Data visualization
- [ ] EDA and feature engineering

### 4. Machine Learning
- [ ] Supervised learning
- [ ] Unsupervised learning
- [ ] Regression and classification algorithms
- [ ] Clustering and dimensionality reduction
- [ ] Model evaluation
- [ ] Overfitting and regularization
- [ ] Hyperparameter tuning
- [ ] Scikit-learn pipelines

### 5. Deep Learning
- [ ] Neural network fundamentals
- [ ] Activation and loss functions
- [ ] Forward and backward propagation
- [ ] CNN, RNN and LSTM
- [ ] Attention and Transformers
- [ ] PyTorch and training loops

### 6. Generative AI
- [ ] LLM fundamentals
- [ ] Transformer architecture
- [ ] Tokens and context windows
- [ ] Embeddings and similarity
- [ ] Prompt engineering
- [ ] LLM API integration
- [ ] Structured outputs and function calling

### 7. RAG Engineering
- [ ] Document ingestion
- [ ] Chunking strategies
- [ ] Embedding models
- [ ] Vector databases
- [ ] Dense and sparse retrieval
- [ ] Hybrid search and reranking
- [ ] Advanced RAG patterns
- [ ] RAG evaluation

### 8. Agents and MCP
- [ ] LangChain fundamentals
- [ ] Tool calling
- [ ] LangGraph architecture
- [ ] Agent state and memory
- [ ] Agent design patterns
- [ ] Multi-agent orchestration
- [ ] MCP architecture and implementation
- [ ] Guardrails and agent evaluation

### 9. Backend Engineering
- [ ] FastAPI
- [ ] REST APIs and HTTP
- [ ] Pydantic and validation
- [ ] PostgreSQL and SQL
- [ ] Authentication and authorization
- [ ] Testing and logging
- [ ] Redis and caching

### 10. Cloud and MLOps
- [ ] Docker
- [ ] GitHub Actions and CI/CD
- [ ] AWS Bedrock
- [ ] AWS Lambda and API Gateway
- [ ] SageMaker AI
- [ ] MLflow and experiment tracking
- [ ] Model monitoring and LLMOps
- [ ] Deployment and observability

### 11. Security and System Design
- [ ] LLM security and prompt injection
- [ ] Responsible AI
- [ ] Traditional system design
- [ ] AI system design
- [ ] Cost and latency optimization

---

## 🧠 Final advice

Keep this as your master AI syllabus and continue **Java DSA separately**. Don't measure progress by how many courses you finish — measure it by whether you can **implement concepts without following a tutorial**.

Your existing **AWS Sentiment Insights** project gives you a practical starting point, so you're not beginning your portfolio from scratch.

---

## 📝 Learning Log

Add a line each time you push something.

| Date | Part | What I learned / built | Link |
|------|------|-----------------------|------|
|      |      |                       |      |