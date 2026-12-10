// Auto-generated from readme.md — Complete AI Engineer Learning Syllabus

export interface TopicItem {
  id: string;
  text: string;
  group?: string;
}

export interface SyllabusSection {
  id: string;
  title: string;
  items: TopicItem[];
}

export interface ResourceItem {
  title: string;
  url: string;
  note: string;
}

export interface RoadmapPart {
  id: string;
  number: number;
  title: string;
  priority: string;
  type: string;
  description: string;
  folder: string;
  sections: SyllabusSection[];
  resources: ResourceItem[];
  assignments: TopicItem[];
  note: string;
}

export interface LearningOrderStep {
  step: number;
  title: string;
  chain: string;
}

export interface PriorityGuideItem {
  level: string;
  subject: string;
  why: string;
}

export interface FlagshipProject {
  id: string;
  number: number;
  name: string;
  tagline: string;
  badge: string;
  problem: string;
  howItWorks: string[];
  features: string[];
  techStack: string[];
  metrics: string[];
  whyDifferent: string;
}

export interface InterviewArea {
  id: string;
  area: string;
  topics: string;
}

export interface MasterChecklistSection {
  id: string;
  title: string;
  items: TopicItem[];
}

export const PROFILE_META = {
  title: 'AI Engineer — Complete Learning Syllabus',
  subtitle: 'A self-paced, topic-by-topic roadmap to become capable of working in AI, Machine Learning, Generative AI, AI Backend Development and MLOps.',
  dsaNote: 'DSA (Java) is practised independently and is intentionally not part of this roadmap.',
  targetProfile: 'Software Engineering + AI/ML + Generative AI + Cloud Deployment',
  careerCombo: 'Java + DSA (independent) + Python + ML fundamentals + GenAI + Backend + AWS',
  roles: [
    'Generative AI Engineer',
    'AI Application Developer',
    'Python Backend Engineer',
    'Junior ML Engineer',
    'MLOps-oriented roles',
  ],
  existingAdvantage: 'AWS Sentiment Insights',
  commitConventions: [
    'learn(python): add generators and decorators notes',
    'build(rag): implement recursive chunking + FAISS retrieval',
    'fix(fastapi): correct JWT expiry handling',
    'eval(signalsleuth): add 150-incident benchmark',
    'docs: update progress tracker',
  ],
  rules: [
    'Work through the parts in the recommended order.',
    'Tick a topic only when you can implement or explain it without a tutorial.',
    'Keep your code, notes and mini-projects in each part\'s folder and push regularly.',
    "Don't measure progress by courses finished — measure it by whether you can build things on your own.",
  ],
};

export const LEARNING_ORDER: LearningOrderStep[] = [
  {
    "step": 1,
    "title": "Programming foundations",
    "chain": "Python → OOP → Advanced Python"
  },
  {
    "step": 2,
    "title": "Data foundations",
    "chain": "NumPy → Pandas → Statistics → Data visualization"
  },
  {
    "step": 3,
    "title": "Machine Learning",
    "chain": "ML algorithms → Scikit-learn → Model evaluation"
  },
  {
    "step": 4,
    "title": "Deep Learning",
    "chain": "Neural networks → PyTorch → Transformers"
  },
  {
    "step": 5,
    "title": "Generative AI",
    "chain": "LLMs → Prompt engineering → Embeddings → APIs"
  },
  {
    "step": 6,
    "title": "RAG engineering",
    "chain": "Chunking → Vector DB → Retrieval → Reranking → Evaluation"
  },
  {
    "step": 7,
    "title": "Agent engineering",
    "chain": "LangChain → LangGraph → Tools → MCP → Multi-agent systems"
  },
  {
    "step": 8,
    "title": "Application engineering",
    "chain": "FastAPI → PostgreSQL → Authentication → Testing"
  },
  {
    "step": 9,
    "title": "Production engineering",
    "chain": "Docker → AWS → CI/CD → MLOps → Monitoring"
  },
  {
    "step": 10,
    "title": "Advanced engineering",
    "chain": "Security → System design → Optimization → Interview preparation"
  }
];

export const PRIORITY_GUIDE: PriorityGuideItem[] = [
  {
    "level": "High",
    "subject": "Python",
    "why": "Strong programming foundation"
  },
  {
    "level": "High",
    "subject": "FastAPI + SQL",
    "why": "Build backend applications"
  },
  {
    "level": "High",
    "subject": "ML fundamentals",
    "why": "Understand how models work"
  },
  {
    "level": "High",
    "subject": "LLM fundamentals",
    "why": "Understand modern AI"
  },
  {
    "level": "High",
    "subject": "RAG",
    "why": "Build enterprise AI applications"
  },
  {
    "level": "High",
    "subject": "LangGraph",
    "why": "Build agent workflows"
  },
  {
    "level": "High",
    "subject": "AWS deployment",
    "why": "Use your existing advantage"
  },
  {
    "level": "Medium",
    "subject": "Deep Learning",
    "why": "Stronger ML foundations"
  },
  {
    "level": "Medium",
    "subject": "MLOps",
    "why": "Production ML workflows"
  },
  {
    "level": "Medium",
    "subject": "MCP",
    "why": "Modern tool integration"
  },
  {
    "level": "Later",
    "subject": "Advanced fine-tuning",
    "why": "Explore after LLM fundamentals"
  },
  {
    "level": "Later",
    "subject": "Computer Vision",
    "why": "Optional specialization"
  }
];

export const ROADMAP_PARTS: RoadmapPart[] = [
  {
    "id": "part-1",
    "number": 1,
    "title": "Python Programming Fundamentals",
    "priority": "High",
    "type": "Foundation — must complete",
    "description": "Foundation — must complete. Python is the primary language for your AI journey. Don't just learn syntax; you should be comfortable writing complete programs.",
    "folder": "01-python/",
    "sections": [
      {
        "id": "p1-s1",
        "title": "1.1 Python basics",
        "items": [
          {
            "id": "p1-s1-i1",
            "text": "Introduction to Python and its ecosystem"
          },
          {
            "id": "p1-s1-i2",
            "text": "Python installation and IDE setup"
          },
          {
            "id": "p1-s1-i3",
            "text": "Variables and naming conventions"
          },
          {
            "id": "p1-s1-i4",
            "text": "Data types: int, float, string, boolean"
          },
          {
            "id": "p1-s1-i5",
            "text": "Type conversion and type checking"
          },
          {
            "id": "p1-s1-i6",
            "text": "Operators: arithmetic, logical, comparison and assignment"
          },
          {
            "id": "p1-s1-i7",
            "text": "Conditional statements: `if`, `elif`, `else`"
          },
          {
            "id": "p1-s1-i8",
            "text": "Loops: `for`, `while`, `break`, `continue` and `pass`"
          },
          {
            "id": "p1-s1-i9",
            "text": "Input and output"
          },
          {
            "id": "p1-s1-i10",
            "text": "String formatting and f-strings"
          }
        ]
      },
      {
        "id": "p1-s2",
        "title": "1.2 Python data structures",
        "items": [
          {
            "id": "p1-s2-i1",
            "text": "Lists and list operations"
          },
          {
            "id": "p1-s2-i2",
            "text": "Tuples and immutability"
          },
          {
            "id": "p1-s2-i3",
            "text": "Sets and set operations"
          },
          {
            "id": "p1-s2-i4",
            "text": "Dictionaries and key-value pairs"
          },
          {
            "id": "p1-s2-i5",
            "text": "Nested data structures"
          },
          {
            "id": "p1-s2-i6",
            "text": "List, dictionary and set comprehensions"
          },
          {
            "id": "p1-s2-i7",
            "text": "Sorting and custom sorting"
          },
          {
            "id": "p1-s2-i8",
            "text": "Iterating over collections"
          },
          {
            "id": "p1-s2-i9",
            "text": "Mutable vs immutable objects"
          },
          {
            "id": "p1-s2-i10",
            "text": "Shallow copy vs deep copy"
          }
        ]
      },
      {
        "id": "p1-s3",
        "title": "1.3 Functions and modular programming",
        "items": [
          {
            "id": "p1-s3-i1",
            "text": "Defining and calling functions"
          },
          {
            "id": "p1-s3-i2",
            "text": "Parameters and arguments"
          },
          {
            "id": "p1-s3-i3",
            "text": "Positional and keyword arguments"
          },
          {
            "id": "p1-s3-i4",
            "text": "Default arguments"
          },
          {
            "id": "p1-s3-i5",
            "text": "`*args` and `**kwargs`"
          },
          {
            "id": "p1-s3-i6",
            "text": "Return values"
          },
          {
            "id": "p1-s3-i7",
            "text": "Lambda functions"
          },
          {
            "id": "p1-s3-i8",
            "text": "Scope: local and global variables"
          },
          {
            "id": "p1-s3-i9",
            "text": "Modules and packages"
          },
          {
            "id": "p1-s3-i10",
            "text": "Import statements"
          },
          {
            "id": "p1-s3-i11",
            "text": "Creating reusable Python modules"
          }
        ]
      },
      {
        "id": "p1-s4",
        "title": "1.4 Object-oriented programming",
        "items": [
          {
            "id": "p1-s4-i1",
            "text": "Classes and objects"
          },
          {
            "id": "p1-s4-i2",
            "text": "Constructors (`__init__`)"
          },
          {
            "id": "p1-s4-i3",
            "text": "Instance and class variables"
          },
          {
            "id": "p1-s4-i4",
            "text": "Instance, class and static methods"
          },
          {
            "id": "p1-s4-i5",
            "text": "Inheritance"
          },
          {
            "id": "p1-s4-i6",
            "text": "Polymorphism"
          },
          {
            "id": "p1-s4-i7",
            "text": "Encapsulation"
          },
          {
            "id": "p1-s4-i8",
            "text": "Abstraction"
          },
          {
            "id": "p1-s4-i9",
            "text": "Method overriding"
          },
          {
            "id": "p1-s4-i10",
            "text": "Composition"
          },
          {
            "id": "p1-s4-i11",
            "text": "Dunder methods"
          },
          {
            "id": "p1-s4-i12",
            "text": "Properties and decorators"
          }
        ]
      },
      {
        "id": "p1-s5",
        "title": "1.5 Advanced Python concepts",
        "items": [
          {
            "id": "p1-s5-i1",
            "text": "Exception handling"
          },
          {
            "id": "p1-s5-i2",
            "text": "Custom exceptions"
          },
          {
            "id": "p1-s5-i3",
            "text": "File handling"
          },
          {
            "id": "p1-s5-i4",
            "text": "Reading and writing CSV and JSON"
          },
          {
            "id": "p1-s5-i5",
            "text": "Iterators and iterables"
          },
          {
            "id": "p1-s5-i6",
            "text": "Generators and `yield`"
          },
          {
            "id": "p1-s5-i7",
            "text": "Decorators"
          },
          {
            "id": "p1-s5-i8",
            "text": "Context managers"
          },
          {
            "id": "p1-s5-i9",
            "text": "Regular expressions"
          },
          {
            "id": "p1-s5-i10",
            "text": "Type hints"
          },
          {
            "id": "p1-s5-i11",
            "text": "Dataclasses"
          },
          {
            "id": "p1-s5-i12",
            "text": "Virtual environments"
          },
          {
            "id": "p1-s5-i13",
            "text": "Package management with pip"
          },
          {
            "id": "p1-s5-i14",
            "text": "`async` and `await`"
          },
          {
            "id": "p1-s5-i15",
            "text": "Multithreading vs multiprocessing"
          },
          {
            "id": "p1-s5-i16",
            "text": "Python memory management and garbage collection basics"
          }
        ]
      }
    ],
    "resources": [
      {
        "title": "Harvard CS50P — Introduction to Programming with Python",
        "url": "https://cs50.harvard.edu/python/",
        "note": "structured beginner-to-intermediate course"
      },
      {
        "title": "Python Official Documentation / Tutorial",
        "url": "https://docs.python.org/3/tutorial/",
        "note": "language concepts and standard library"
      },
      {
        "title": "Kaggle Learn — Python",
        "url": "https://www.kaggle.com/learn/python",
        "note": "interactive exercises"
      },
      {
        "title": "Practise Python — extra exercises",
        "url": "",
        "note": ""
      }
    ],
    "assignments": [
      {
        "id": "p1-a1",
        "text": "Expense tracker using Python and JSON"
      },
      {
        "id": "p1-a2",
        "text": "CSV data analyser"
      },
      {
        "id": "p1-a3",
        "text": "File organiser"
      },
      {
        "id": "p1-a4",
        "text": "API data fetcher"
      },
      {
        "id": "p1-a5",
        "text": "Object-oriented employee management program"
      }
    ],
    "note": ""
  },
  {
    "id": "part-2",
    "number": 2,
    "title": "Mathematics and Statistics for AI",
    "priority": "Medium",
    "type": "Foundation — important for ML",
    "description": "Foundation — important for ML understanding. You don't need advanced mathematics immediately, but you should understand the mathematics behind machine learning.",
    "folder": "02-math-stats/",
    "sections": [
      {
        "id": "p2-s1",
        "title": "2.1 Linear algebra",
        "items": [
          {
            "id": "p2-s1-i1",
            "text": "Scalars, vectors and matrices"
          },
          {
            "id": "p2-s1-i2",
            "text": "Vector operations"
          },
          {
            "id": "p2-s1-i3",
            "text": "Matrix addition and multiplication"
          },
          {
            "id": "p2-s1-i4",
            "text": "Dot product"
          },
          {
            "id": "p2-s1-i5",
            "text": "Matrix transpose"
          },
          {
            "id": "p2-s1-i6",
            "text": "Identity matrix"
          },
          {
            "id": "p2-s1-i7",
            "text": "Matrix inverse"
          },
          {
            "id": "p2-s1-i8",
            "text": "Vector magnitude and normalization"
          },
          {
            "id": "p2-s1-i9",
            "text": "Linear transformations"
          },
          {
            "id": "p2-s1-i10",
            "text": "Eigenvalues and eigenvectors (basic understanding)"
          }
        ]
      },
      {
        "id": "p2-s2",
        "title": "2.2 Probability",
        "items": [
          {
            "id": "p2-s2-i1",
            "text": "Basic probability"
          },
          {
            "id": "p2-s2-i2",
            "text": "Conditional probability"
          },
          {
            "id": "p2-s2-i3",
            "text": "Independent and dependent events"
          },
          {
            "id": "p2-s2-i4",
            "text": "Bayes' theorem"
          },
          {
            "id": "p2-s2-i5",
            "text": "Random variables"
          },
          {
            "id": "p2-s2-i6",
            "text": "Probability distributions"
          },
          {
            "id": "p2-s2-i7",
            "text": "Normal distribution"
          },
          {
            "id": "p2-s2-i8",
            "text": "Bernoulli and binomial distributions"
          },
          {
            "id": "p2-s2-i9",
            "text": "Expected value and variance"
          }
        ]
      },
      {
        "id": "p2-s3",
        "title": "2.3 Statistics",
        "items": [
          {
            "id": "p2-s3-i1",
            "text": "Mean, median and mode"
          },
          {
            "id": "p2-s3-i2",
            "text": "Variance and standard deviation"
          },
          {
            "id": "p2-s3-i3",
            "text": "Percentiles and quartiles"
          },
          {
            "id": "p2-s3-i4",
            "text": "Covariance and correlation"
          },
          {
            "id": "p2-s3-i5",
            "text": "Sampling"
          },
          {
            "id": "p2-s3-i6",
            "text": "Population vs sample"
          },
          {
            "id": "p2-s3-i7",
            "text": "Hypothesis testing"
          },
          {
            "id": "p2-s3-i8",
            "text": "P-values and confidence intervals"
          },
          {
            "id": "p2-s3-i9",
            "text": "Outliers"
          },
          {
            "id": "p2-s3-i10",
            "text": "Statistical significance"
          }
        ]
      },
      {
        "id": "p2-s4",
        "title": "2.4 Calculus and optimization",
        "items": [
          {
            "id": "p2-s4-i1",
            "text": "Functions and graphs"
          },
          {
            "id": "p2-s4-i2",
            "text": "Limits"
          },
          {
            "id": "p2-s4-i3",
            "text": "Derivatives"
          },
          {
            "id": "p2-s4-i4",
            "text": "Partial derivatives"
          },
          {
            "id": "p2-s4-i5",
            "text": "Chain rule"
          },
          {
            "id": "p2-s4-i6",
            "text": "Gradients"
          },
          {
            "id": "p2-s4-i7",
            "text": "Gradient descent"
          },
          {
            "id": "p2-s4-i8",
            "text": "Learning rate"
          },
          {
            "id": "p2-s4-i9",
            "text": "Loss functions"
          },
          {
            "id": "p2-s4-i10",
            "text": "Local and global minima"
          }
        ]
      }
    ],
    "resources": [
      {
        "title": "3Blue1Brown — Essence of Linear Algebra",
        "url": "https://www.3blue1brown.com/topics/linear-algebra",
        "note": ""
      },
      {
        "title": "3Blue1Brown — Essence of Calculus",
        "url": "https://www.3blue1brown.com/topics/calculus",
        "note": ""
      },
      {
        "title": "Khan Academy — Statistics and Probability",
        "url": "https://www.khanacademy.org/math/statistics-probability",
        "note": ""
      },
      {
        "title": "Seeing Theory — Visual Probability",
        "url": "https://seeing-theory.brown.edu/",
        "note": ""
      },
      {
        "title": "StatQuest — Statistics and ML",
        "url": "https://www.youtube.com/@statquest",
        "note": ""
      }
    ],
    "assignments": [],
    "note": "**🎯 Expected outcome:** Understand vectors, embeddings, probability, gradients and why ML models learn from data."
  },
  {
    "id": "part-3",
    "number": 3,
    "title": "Data Analysis and Data Processing",
    "priority": "High",
    "type": "Foundation — must complete",
    "description": "Foundation — must complete. AI applications depend heavily on data. Before building models, learn how to work with datasets.",
    "folder": "03-data-analysis/",
    "sections": [
      {
        "id": "p3-s1",
        "title": "3.1 NumPy",
        "items": [
          {
            "id": "p3-s1-i1",
            "text": "NumPy arrays"
          },
          {
            "id": "p3-s1-i2",
            "text": "Array creation"
          },
          {
            "id": "p3-s1-i3",
            "text": "Indexing and slicing"
          },
          {
            "id": "p3-s1-i4",
            "text": "Broadcasting"
          },
          {
            "id": "p3-s1-i5",
            "text": "Vectorized operations"
          },
          {
            "id": "p3-s1-i6",
            "text": "Reshaping arrays"
          },
          {
            "id": "p3-s1-i7",
            "text": "Aggregation functions"
          },
          {
            "id": "p3-s1-i8",
            "text": "Random number generation"
          },
          {
            "id": "p3-s1-i9",
            "text": "Mathematical operations"
          },
          {
            "id": "p3-s1-i10",
            "text": "Working with multidimensional arrays"
          }
        ]
      },
      {
        "id": "p3-s2",
        "title": "3.2 Pandas",
        "items": [
          {
            "id": "p3-s2-i1",
            "text": "Series and DataFrames"
          },
          {
            "id": "p3-s2-i2",
            "text": "Reading CSV, Excel and JSON"
          },
          {
            "id": "p3-s2-i3",
            "text": "Selecting rows and columns"
          },
          {
            "id": "p3-s2-i4",
            "text": "Filtering data"
          },
          {
            "id": "p3-s2-i5",
            "text": "Handling missing values"
          },
          {
            "id": "p3-s2-i6",
            "text": "Removing duplicates"
          },
          {
            "id": "p3-s2-i7",
            "text": "Sorting and grouping"
          },
          {
            "id": "p3-s2-i8",
            "text": "`groupby()` and aggregation"
          },
          {
            "id": "p3-s2-i9",
            "text": "Merging and joining DataFrames"
          },
          {
            "id": "p3-s2-i10",
            "text": "Data type conversion"
          },
          {
            "id": "p3-s2-i11",
            "text": "Date and time processing"
          },
          {
            "id": "p3-s2-i12",
            "text": "Data cleaning"
          },
          {
            "id": "p3-s2-i13",
            "text": "Feature preparation"
          }
        ]
      },
      {
        "id": "p3-s3",
        "title": "3.3 Data visualization",
        "items": [
          {
            "id": "p3-s3-i1",
            "text": "Matplotlib fundamentals"
          },
          {
            "id": "p3-s3-i2",
            "text": "Seaborn fundamentals"
          },
          {
            "id": "p3-s3-i3",
            "text": "Histograms"
          },
          {
            "id": "p3-s3-i4",
            "text": "Scatter plots"
          },
          {
            "id": "p3-s3-i5",
            "text": "Bar charts"
          },
          {
            "id": "p3-s3-i6",
            "text": "Box plots"
          },
          {
            "id": "p3-s3-i7",
            "text": "Correlation heatmaps"
          },
          {
            "id": "p3-s3-i8",
            "text": "Distribution analysis"
          },
          {
            "id": "p3-s3-i9",
            "text": "Exploratory Data Analysis (EDA)"
          }
        ]
      },
      {
        "id": "p3-s4",
        "title": "3.4 Working with real-world data",
        "items": [
          {
            "id": "p3-s4-i1",
            "text": "Data collection from APIs"
          },
          {
            "id": "p3-s4-i2",
            "text": "Web data extraction fundamentals"
          },
          {
            "id": "p3-s4-i3",
            "text": "Data validation"
          },
          {
            "id": "p3-s4-i4",
            "text": "Data preprocessing"
          },
          {
            "id": "p3-s4-i5",
            "text": "Outlier detection"
          },
          {
            "id": "p3-s4-i6",
            "text": "Encoding categorical variables"
          },
          {
            "id": "p3-s4-i7",
            "text": "Feature scaling"
          },
          {
            "id": "p3-s4-i8",
            "text": "Normalization and standardization"
          },
          {
            "id": "p3-s4-i9",
            "text": "Handling imbalanced datasets"
          }
        ]
      }
    ],
    "resources": [
      {
        "title": "NumPy learning resources",
        "url": "",
        "note": ""
      },
      {
        "title": "Pandas \"Getting started\"",
        "url": "",
        "note": ""
      },
      {
        "title": "Matplotlib tutorials",
        "url": "",
        "note": ""
      },
      {
        "title": "Kaggle Learn — Pandas",
        "url": "https://www.kaggle.com/learn/pandas",
        "note": ""
      },
      {
        "title": "Kaggle Learn — Data Visualization",
        "url": "https://www.kaggle.com/learn/data-visualization",
        "note": ""
      }
    ],
    "assignments": [
      {
        "id": "p3-a1",
        "text": "Analyse a real-world **e-commerce dataset** and produce a report covering revenue, customer behaviour, product performance and trends"
      }
    ],
    "note": ""
  },
  {
    "id": "part-4",
    "number": 4,
    "title": "Machine Learning Fundamentals",
    "priority": "High",
    "type": "Core AI knowledge",
    "description": "Core AI knowledge. This is where you begin learning how machines make predictions from data.",
    "folder": "04-machine-learning/",
    "sections": [
      {
        "id": "p4-s1",
        "title": "4.1 Introduction to Machine Learning",
        "items": [
          {
            "id": "p4-s1-i1",
            "text": "What is Machine Learning?"
          },
          {
            "id": "p4-s1-i2",
            "text": "AI vs ML vs Deep Learning vs Generative AI"
          },
          {
            "id": "p4-s1-i3",
            "text": "Traditional programming vs ML"
          },
          {
            "id": "p4-s1-i4",
            "text": "Types of Machine Learning"
          },
          {
            "id": "p4-s1-i5",
            "text": "Supervised learning"
          },
          {
            "id": "p4-s1-i6",
            "text": "Unsupervised learning"
          },
          {
            "id": "p4-s1-i7",
            "text": "Semi-supervised learning"
          },
          {
            "id": "p4-s1-i8",
            "text": "Reinforcement learning"
          },
          {
            "id": "p4-s1-i9",
            "text": "Training data vs testing data"
          },
          {
            "id": "p4-s1-i10",
            "text": "Features and labels"
          },
          {
            "id": "p4-s1-i11",
            "text": "Model training"
          },
          {
            "id": "p4-s1-i12",
            "text": "Model inference"
          },
          {
            "id": "p4-s1-i13",
            "text": "Generalization"
          }
        ]
      },
      {
        "id": "p4-s2",
        "title": "4.2 Supervised Learning",
        "items": [
          {
            "id": "p4-s2-i1",
            "text": "Simple Linear Regression",
            "group": "Regression algorithms"
          },
          {
            "id": "p4-s2-i2",
            "text": "Multiple Linear Regression",
            "group": "Regression algorithms"
          },
          {
            "id": "p4-s2-i3",
            "text": "Polynomial Regression",
            "group": "Regression algorithms"
          },
          {
            "id": "p4-s2-i4",
            "text": "Ridge Regression",
            "group": "Regression algorithms"
          },
          {
            "id": "p4-s2-i5",
            "text": "Lasso Regression",
            "group": "Regression algorithms"
          },
          {
            "id": "p4-s2-i6",
            "text": "Elastic Net",
            "group": "Regression algorithms"
          },
          {
            "id": "p4-s2-i7",
            "text": "Logistic Regression",
            "group": "Classification algorithms"
          },
          {
            "id": "p4-s2-i8",
            "text": "K-Nearest Neighbors",
            "group": "Classification algorithms"
          },
          {
            "id": "p4-s2-i9",
            "text": "Decision Trees",
            "group": "Classification algorithms"
          },
          {
            "id": "p4-s2-i10",
            "text": "Random Forest",
            "group": "Classification algorithms"
          },
          {
            "id": "p4-s2-i11",
            "text": "Support Vector Machines",
            "group": "Classification algorithms"
          },
          {
            "id": "p4-s2-i12",
            "text": "Naive Bayes",
            "group": "Classification algorithms"
          },
          {
            "id": "p4-s2-i13",
            "text": "Gradient Boosting",
            "group": "Classification algorithms"
          },
          {
            "id": "p4-s2-i14",
            "text": "XGBoost",
            "group": "Classification algorithms"
          }
        ]
      },
      {
        "id": "p4-s3",
        "title": "4.3 Unsupervised Learning",
        "items": [
          {
            "id": "p4-s3-i1",
            "text": "K-Means Clustering"
          },
          {
            "id": "p4-s3-i2",
            "text": "Hierarchical Clustering"
          },
          {
            "id": "p4-s3-i3",
            "text": "DBSCAN"
          },
          {
            "id": "p4-s3-i4",
            "text": "Principal Component Analysis (PCA)"
          },
          {
            "id": "p4-s3-i5",
            "text": "Dimensionality reduction"
          },
          {
            "id": "p4-s3-i6",
            "text": "Anomaly detection"
          },
          {
            "id": "p4-s3-i7",
            "text": "Association rule learning"
          }
        ]
      },
      {
        "id": "p4-s4",
        "title": "4.4 Model evaluation",
        "items": [
          {
            "id": "p4-s4-i1",
            "text": "Train/test split"
          },
          {
            "id": "p4-s4-i2",
            "text": "Cross-validation"
          },
          {
            "id": "p4-s4-i3",
            "text": "Accuracy"
          },
          {
            "id": "p4-s4-i4",
            "text": "Precision"
          },
          {
            "id": "p4-s4-i5",
            "text": "Recall"
          },
          {
            "id": "p4-s4-i6",
            "text": "F1-score"
          },
          {
            "id": "p4-s4-i7",
            "text": "Confusion matrix"
          },
          {
            "id": "p4-s4-i8",
            "text": "ROC curve"
          },
          {
            "id": "p4-s4-i9",
            "text": "AUC"
          },
          {
            "id": "p4-s4-i10",
            "text": "Mean Absolute Error"
          },
          {
            "id": "p4-s4-i11",
            "text": "Mean Squared Error"
          },
          {
            "id": "p4-s4-i12",
            "text": "Root Mean Squared Error"
          },
          {
            "id": "p4-s4-i13",
            "text": "R-squared"
          }
        ]
      },
      {
        "id": "p4-s5",
        "title": "4.5 Model optimization",
        "items": [
          {
            "id": "p4-s5-i1",
            "text": "Overfitting and underfitting"
          },
          {
            "id": "p4-s5-i2",
            "text": "Bias-variance trade-off"
          },
          {
            "id": "p4-s5-i3",
            "text": "Regularization"
          },
          {
            "id": "p4-s5-i4",
            "text": "Hyperparameter tuning"
          },
          {
            "id": "p4-s5-i5",
            "text": "Grid Search"
          },
          {
            "id": "p4-s5-i6",
            "text": "Random Search"
          },
          {
            "id": "p4-s5-i7",
            "text": "Cross-validation"
          },
          {
            "id": "p4-s5-i8",
            "text": "Feature selection"
          },
          {
            "id": "p4-s5-i9",
            "text": "Feature engineering"
          },
          {
            "id": "p4-s5-i10",
            "text": "Class imbalance handling"
          }
        ]
      },
      {
        "id": "p4-s6",
        "title": "4.6 Scikit-learn",
        "items": [
          {
            "id": "p4-s6-i1",
            "text": "Loading datasets"
          },
          {
            "id": "p4-s6-i2",
            "text": "Preprocessing"
          },
          {
            "id": "p4-s6-i3",
            "text": "Building pipelines"
          },
          {
            "id": "p4-s6-i4",
            "text": "Training models"
          },
          {
            "id": "p4-s6-i5",
            "text": "Evaluating models"
          },
          {
            "id": "p4-s6-i6",
            "text": "Saving models"
          },
          {
            "id": "p4-s6-i7",
            "text": "Loading trained models"
          },
          {
            "id": "p4-s6-i8",
            "text": "Making predictions"
          },
          {
            "id": "p4-s6-i9",
            "text": "Hyperparameter optimization"
          }
        ]
      }
    ],
    "resources": [
      {
        "title": "Kaggle — Intro to Machine Learning",
        "url": "https://www.kaggle.com/learn/intro-to-machine-learning",
        "note": ""
      },
      {
        "title": "Kaggle — Intermediate Machine Learning",
        "url": "https://www.kaggle.com/learn/intermediate-machine-learning",
        "note": ""
      },
      {
        "title": "Scikit-learn official user guide",
        "url": "https://scikit-learn.org/stable/user_guide.html",
        "note": ""
      },
      {
        "title": "StatQuest YouTube",
        "url": "https://www.youtube.com/@statquest",
        "note": ""
      },
      {
        "title": "3Blue1Brown YouTube",
        "url": "https://www.youtube.com/@3blue1brown",
        "note": ""
      }
    ],
    "assignments": [
      {
        "id": "p4-a1",
        "text": "House Price Prediction"
      },
      {
        "id": "p4-a2",
        "text": "Customer Churn Prediction"
      },
      {
        "id": "p4-a3",
        "text": "Loan Approval Prediction"
      },
      {
        "id": "p4-a4",
        "text": "Customer Segmentation"
      },
      {
        "id": "p4-a5",
        "text": "Product Recommendation System"
      }
    ],
    "note": ""
  },
  {
    "id": "part-5",
    "number": 5,
    "title": "Deep Learning and Neural Networks",
    "priority": "Medium",
    "type": "Advanced AI/ML roles",
    "description": "Important for advanced AI and ML roles. Understand how neural networks learn and how deep learning models are built.",
    "folder": "05-deep-learning/",
    "sections": [
      {
        "id": "p5-s1",
        "title": "5.1 Neural network fundamentals",
        "items": [
          {
            "id": "p5-s1-i1",
            "text": "What is a neural network?"
          },
          {
            "id": "p5-s1-i2",
            "text": "Biological vs artificial neurons"
          },
          {
            "id": "p5-s1-i3",
            "text": "Perceptron"
          },
          {
            "id": "p5-s1-i4",
            "text": "Input, hidden and output layers"
          },
          {
            "id": "p5-s1-i5",
            "text": "Weights and biases"
          },
          {
            "id": "p5-s1-i6",
            "text": "Activation functions"
          },
          {
            "id": "p5-s1-i7",
            "text": "Sigmoid"
          },
          {
            "id": "p5-s1-i8",
            "text": "ReLU"
          },
          {
            "id": "p5-s1-i9",
            "text": "Tanh"
          },
          {
            "id": "p5-s1-i10",
            "text": "Softmax"
          },
          {
            "id": "p5-s1-i11",
            "text": "Forward propagation"
          },
          {
            "id": "p5-s1-i12",
            "text": "Backpropagation"
          },
          {
            "id": "p5-s1-i13",
            "text": "Loss functions"
          },
          {
            "id": "p5-s1-i14",
            "text": "Gradient descent"
          },
          {
            "id": "p5-s1-i15",
            "text": "Optimizers: SGD, Adam and RMSprop"
          },
          {
            "id": "p5-s1-i16",
            "text": "Learning rate"
          },
          {
            "id": "p5-s1-i17",
            "text": "Epochs and batch size"
          }
        ]
      },
      {
        "id": "p5-s2",
        "title": "5.2 Deep learning architectures",
        "items": [
          {
            "id": "p5-s2-i1",
            "text": "Artificial Neural Networks (ANN)"
          },
          {
            "id": "p5-s2-i2",
            "text": "Convolutional Neural Networks (CNN)"
          },
          {
            "id": "p5-s2-i3",
            "text": "Recurrent Neural Networks (RNN)"
          },
          {
            "id": "p5-s2-i4",
            "text": "Long Short-Term Memory (LSTM)"
          },
          {
            "id": "p5-s2-i5",
            "text": "Gated Recurrent Units (GRU)"
          },
          {
            "id": "p5-s2-i6",
            "text": "Autoencoders"
          },
          {
            "id": "p5-s2-i7",
            "text": "Generative Adversarial Networks (GANs)"
          },
          {
            "id": "p5-s2-i8",
            "text": "Attention mechanisms"
          },
          {
            "id": "p5-s2-i9",
            "text": "Transformer architecture"
          }
        ]
      },
      {
        "id": "p5-s3",
        "title": "5.3 PyTorch",
        "items": [
          {
            "id": "p5-s3-i1",
            "text": "Tensors"
          },
          {
            "id": "p5-s3-i2",
            "text": "Tensor operations"
          },
          {
            "id": "p5-s3-i3",
            "text": "Autograd"
          },
          {
            "id": "p5-s3-i4",
            "text": "Computational graphs"
          },
          {
            "id": "p5-s3-i5",
            "text": "Building neural networks"
          },
          {
            "id": "p5-s3-i6",
            "text": "`nn.Module`"
          },
          {
            "id": "p5-s3-i7",
            "text": "Loss functions"
          },
          {
            "id": "p5-s3-i8",
            "text": "Optimizers"
          },
          {
            "id": "p5-s3-i9",
            "text": "DataLoaders"
          },
          {
            "id": "p5-s3-i10",
            "text": "Training loops"
          },
          {
            "id": "p5-s3-i11",
            "text": "Validation"
          },
          {
            "id": "p5-s3-i12",
            "text": "Saving and loading checkpoints"
          },
          {
            "id": "p5-s3-i13",
            "text": "GPU and CUDA fundamentals"
          }
        ]
      }
    ],
    "resources": [
      {
        "title": "Deep Learning Specialization (DeepLearning.AI)",
        "url": "",
        "note": ""
      },
      {
        "title": "PyTorch — Learn the Basics",
        "url": "https://pytorch.org/tutorials/beginner/basics/intro.html",
        "note": ""
      },
      {
        "title": "3Blue1Brown — Neural Networks",
        "url": "https://www.3blue1brown.com/topics/neural-networks",
        "note": ""
      },
      {
        "title": "Dive into Deep Learning",
        "url": "https://d2l.ai/",
        "note": ""
      }
    ],
    "assignments": [
      {
        "id": "p5-a1",
        "text": "Handwritten Digit Recognition using MNIST"
      },
      {
        "id": "p5-a2",
        "text": "Image Classification"
      },
      {
        "id": "p5-a3",
        "text": "Basic Neural Network for Customer Churn"
      },
      {
        "id": "p5-a4",
        "text": "Sentiment Classification using an LSTM"
      }
    ],
    "note": "💡 You don't need to master every architecture before moving into GenAI. Understand the fundamentals and implement **at least one neural network yourself**."
  },
  {
    "id": "part-6",
    "number": 6,
    "title": "Generative AI and LLM Fundamentals",
    "priority": "High",
    "type": "Major career specialization",
    "description": "Major career specialization. One of the most important sections of this roadmap.",
    "folder": "06-genai-llm/",
    "sections": [
      {
        "id": "p6-s1",
        "title": "6.1 Understanding Large Language Models",
        "items": [
          {
            "id": "p6-s1-i1",
            "text": "What is Generative AI?"
          },
          {
            "id": "p6-s1-i2",
            "text": "What is an LLM?"
          },
          {
            "id": "p6-s1-i3",
            "text": "How LLMs generate text"
          },
          {
            "id": "p6-s1-i4",
            "text": "Pre-training vs fine-tuning"
          },
          {
            "id": "p6-s1-i5",
            "text": "Parameters and model size"
          },
          {
            "id": "p6-s1-i6",
            "text": "Tokens and tokenization"
          },
          {
            "id": "p6-s1-i7",
            "text": "Context windows"
          },
          {
            "id": "p6-s1-i8",
            "text": "Vocabulary"
          },
          {
            "id": "p6-s1-i9",
            "text": "Next-token prediction"
          },
          {
            "id": "p6-s1-i10",
            "text": "Temperature"
          },
          {
            "id": "p6-s1-i11",
            "text": "Top-k sampling"
          },
          {
            "id": "p6-s1-i12",
            "text": "Top-p sampling"
          },
          {
            "id": "p6-s1-i13",
            "text": "System prompts and user prompts"
          },
          {
            "id": "p6-s1-i14",
            "text": "Inference"
          },
          {
            "id": "p6-s1-i15",
            "text": "Hallucinations"
          },
          {
            "id": "p6-s1-i16",
            "text": "Model limitations"
          }
        ]
      },
      {
        "id": "p6-s2",
        "title": "6.2 Transformer architecture",
        "items": [
          {
            "id": "p6-s2-i1",
            "text": "Encoder and decoder architecture"
          },
          {
            "id": "p6-s2-i2",
            "text": "Self-attention"
          },
          {
            "id": "p6-s2-i3",
            "text": "Multi-head attention"
          },
          {
            "id": "p6-s2-i4",
            "text": "Query, Key and Value"
          },
          {
            "id": "p6-s2-i5",
            "text": "Positional encoding"
          },
          {
            "id": "p6-s2-i6",
            "text": "Feed-forward networks"
          },
          {
            "id": "p6-s2-i7",
            "text": "Residual connections"
          },
          {
            "id": "p6-s2-i8",
            "text": "Layer normalization"
          },
          {
            "id": "p6-s2-i9",
            "text": "Masked attention"
          },
          {
            "id": "p6-s2-i10",
            "text": "Encoder-only models"
          },
          {
            "id": "p6-s2-i11",
            "text": "Decoder-only models"
          },
          {
            "id": "p6-s2-i12",
            "text": "Encoder-decoder models"
          },
          {
            "id": "p6-s2-i13",
            "text": "BERT",
            "group": "Understand the difference between"
          },
          {
            "id": "p6-s2-i14",
            "text": "GPT",
            "group": "Understand the difference between"
          },
          {
            "id": "p6-s2-i15",
            "text": "T5",
            "group": "Understand the difference between"
          },
          {
            "id": "p6-s2-i16",
            "text": "Llama",
            "group": "Understand the difference between"
          },
          {
            "id": "p6-s2-i17",
            "text": "Claude",
            "group": "Understand the difference between"
          },
          {
            "id": "p6-s2-i18",
            "text": "Gemini",
            "group": "Understand the difference between"
          }
        ]
      },
      {
        "id": "p6-s3",
        "title": "6.3 Embeddings and semantic search",
        "items": [
          {
            "id": "p6-s3-i1",
            "text": "What are embeddings?"
          },
          {
            "id": "p6-s3-i2",
            "text": "Text embeddings"
          },
          {
            "id": "p6-s3-i3",
            "text": "Sentence embeddings"
          },
          {
            "id": "p6-s3-i4",
            "text": "Embedding dimensions"
          },
          {
            "id": "p6-s3-i5",
            "text": "Cosine similarity"
          },
          {
            "id": "p6-s3-i6",
            "text": "Euclidean distance"
          },
          {
            "id": "p6-s3-i7",
            "text": "Dot product"
          },
          {
            "id": "p6-s3-i8",
            "text": "Semantic similarity"
          },
          {
            "id": "p6-s3-i9",
            "text": "Dense retrieval"
          },
          {
            "id": "p6-s3-i10",
            "text": "Sparse retrieval"
          },
          {
            "id": "p6-s3-i11",
            "text": "Vector search"
          },
          {
            "id": "p6-s3-i12",
            "text": "Similarity thresholds"
          },
          {
            "id": "p6-s3-i13",
            "text": "Embedding model selection"
          }
        ]
      },
      {
        "id": "p6-s4",
        "title": "6.4 Prompt engineering",
        "items": [
          {
            "id": "p6-s4-i1",
            "text": "Zero-shot prompting"
          },
          {
            "id": "p6-s4-i2",
            "text": "Few-shot prompting"
          },
          {
            "id": "p6-s4-i3",
            "text": "Chain-of-thought concepts"
          },
          {
            "id": "p6-s4-i4",
            "text": "Role prompting"
          },
          {
            "id": "p6-s4-i5",
            "text": "Contextual prompting"
          },
          {
            "id": "p6-s4-i6",
            "text": "Structured prompting"
          },
          {
            "id": "p6-s4-i7",
            "text": "Output formatting"
          },
          {
            "id": "p6-s4-i8",
            "text": "JSON outputs"
          },
          {
            "id": "p6-s4-i9",
            "text": "Prompt templates"
          },
          {
            "id": "p6-s4-i10",
            "text": "Prompt chaining"
          },
          {
            "id": "p6-s4-i11",
            "text": "Prompt injection"
          },
          {
            "id": "p6-s4-i12",
            "text": "System prompt design"
          },
          {
            "id": "p6-s4-i13",
            "text": "Prompt versioning"
          },
          {
            "id": "p6-s4-i14",
            "text": "Prompt evaluation"
          }
        ]
      },
      {
        "id": "p6-s5",
        "title": "6.5 LLM APIs and model providers",
        "items": [
          {
            "id": "p6-s5-i1",
            "text": "OpenAI APIs",
            "group": "Providers"
          },
          {
            "id": "p6-s5-i2",
            "text": "Anthropic APIs",
            "group": "Providers"
          },
          {
            "id": "p6-s5-i3",
            "text": "Google Gemini APIs",
            "group": "Providers"
          },
          {
            "id": "p6-s5-i4",
            "text": "Hugging Face models",
            "group": "Providers"
          },
          {
            "id": "p6-s5-i5",
            "text": "AWS Bedrock",
            "group": "Providers"
          },
          {
            "id": "p6-s5-i6",
            "text": "Open-source models",
            "group": "Providers"
          },
          {
            "id": "p6-s5-i7",
            "text": "API authentication",
            "group": "Concepts"
          },
          {
            "id": "p6-s5-i8",
            "text": "Sending messages",
            "group": "Concepts"
          },
          {
            "id": "p6-s5-i9",
            "text": "Model parameters",
            "group": "Concepts"
          },
          {
            "id": "p6-s5-i10",
            "text": "Streaming responses",
            "group": "Concepts"
          },
          {
            "id": "p6-s5-i11",
            "text": "Structured outputs",
            "group": "Concepts"
          },
          {
            "id": "p6-s5-i12",
            "text": "Tool/function calling",
            "group": "Concepts"
          },
          {
            "id": "p6-s5-i13",
            "text": "Error handling",
            "group": "Concepts"
          },
          {
            "id": "p6-s5-i14",
            "text": "Rate limits",
            "group": "Concepts"
          },
          {
            "id": "p6-s5-i15",
            "text": "Retries",
            "group": "Concepts"
          },
          {
            "id": "p6-s5-i16",
            "text": "Token usage and billing",
            "group": "Concepts"
          }
        ]
      }
    ],
    "resources": [
      {
        "title": "Hugging Face Courses",
        "url": "https://huggingface.co/learn",
        "note": "Transformers, NLP and model usage"
      },
      {
        "title": "DeepLearning.AI Short Courses",
        "url": "https://www.deeplearning.ai/short-courses/",
        "note": "prompt engineering and LLM application development"
      },
      {
        "title": "3Blue1Brown — visual Transformer explanations",
        "url": "",
        "note": ""
      },
      {
        "title": "OpenAI API documentation",
        "url": "",
        "note": ""
      },
      {
        "title": "Anthropic documentation",
        "url": "https://docs.claude.com",
        "note": "Claude API"
      },
      {
        "title": "Gemini API documentation",
        "url": "",
        "note": ""
      }
    ],
    "assignments": [
      {
        "id": "p6-a1",
        "text": "Build a Python application that accepts a question, calls an LLM API and returns a **structured JSON response with proper error handling**"
      }
    ],
    "note": ""
  },
  {
    "id": "part-7",
    "number": 7,
    "title": "Retrieval-Augmented Generation (RAG)",
    "priority": "High",
    "type": "Essential GenAI skill",
    "description": "Essential GenAI engineering skill. RAG is particularly important for enterprise AI applications because it lets an LLM answer using external knowledge sources.",
    "folder": "07-rag/",
    "sections": [
      {
        "id": "p7-s1",
        "title": "7.1 RAG fundamentals",
        "items": [
          {
            "id": "p7-s1-i1",
            "text": "What is RAG?"
          },
          {
            "id": "p7-s1-i2",
            "text": "Why do we need RAG?"
          },
          {
            "id": "p7-s1-i3",
            "text": "RAG vs fine-tuning"
          },
          {
            "id": "p7-s1-i4",
            "text": "RAG architecture"
          },
          {
            "id": "p7-s1-i5",
            "text": "Offline ingestion vs online retrieval"
          },
          {
            "id": "p7-s1-i6",
            "text": "Document ingestion pipelines"
          },
          {
            "id": "p7-s1-i7",
            "text": "Knowledge sources"
          },
          {
            "id": "p7-s1-i8",
            "text": "Retrieval and generation"
          }
        ]
      },
      {
        "id": "p7-s2",
        "title": "7.2 Document processing",
        "items": [
          {
            "id": "p7-s2-i1",
            "text": "PDF loading"
          },
          {
            "id": "p7-s2-i2",
            "text": "DOCX processing"
          },
          {
            "id": "p7-s2-i3",
            "text": "TXT and CSV processing"
          },
          {
            "id": "p7-s2-i4",
            "text": "HTML processing"
          },
          {
            "id": "p7-s2-i5",
            "text": "OCR for scanned documents"
          },
          {
            "id": "p7-s2-i6",
            "text": "Metadata extraction"
          },
          {
            "id": "p7-s2-i7",
            "text": "Document cleaning"
          },
          {
            "id": "p7-s2-i8",
            "text": "Duplicate detection"
          }
        ]
      },
      {
        "id": "p7-s3",
        "title": "7.3 Chunking strategies",
        "items": [
          {
            "id": "p7-s3-i1",
            "text": "Fixed-size chunking"
          },
          {
            "id": "p7-s3-i2",
            "text": "Recursive character splitting"
          },
          {
            "id": "p7-s3-i3",
            "text": "Sentence-based chunking"
          },
          {
            "id": "p7-s3-i4",
            "text": "Semantic chunking"
          },
          {
            "id": "p7-s3-i5",
            "text": "Parent-child chunking"
          },
          {
            "id": "p7-s3-i6",
            "text": "Document structure-aware chunking"
          },
          {
            "id": "p7-s3-i7",
            "text": "Chunk overlap"
          },
          {
            "id": "p7-s3-i8",
            "text": "Chunk size optimization"
          },
          {
            "id": "p7-s3-i9",
            "text": "Metadata-based filtering"
          }
        ]
      },
      {
        "id": "p7-s4",
        "title": "7.4 Embedding and vector databases",
        "items": [
          {
            "id": "p7-s4-i1",
            "text": "FAISS",
            "group": "Technologies"
          },
          {
            "id": "p7-s4-i2",
            "text": "Chroma",
            "group": "Technologies"
          },
          {
            "id": "p7-s4-i3",
            "text": "Pinecone",
            "group": "Technologies"
          },
          {
            "id": "p7-s4-i4",
            "text": "Weaviate",
            "group": "Technologies"
          },
          {
            "id": "p7-s4-i5",
            "text": "Qdrant",
            "group": "Technologies"
          },
          {
            "id": "p7-s4-i6",
            "text": "Amazon OpenSearch",
            "group": "Technologies"
          },
          {
            "id": "p7-s4-i7",
            "text": "Vector indexing",
            "group": "Topics"
          },
          {
            "id": "p7-s4-i8",
            "text": "Similarity search",
            "group": "Topics"
          },
          {
            "id": "p7-s4-i9",
            "text": "Approximate nearest neighbours",
            "group": "Topics"
          },
          {
            "id": "p7-s4-i10",
            "text": "Metadata filtering",
            "group": "Topics"
          },
          {
            "id": "p7-s4-i11",
            "text": "Index creation",
            "group": "Topics"
          },
          {
            "id": "p7-s4-i12",
            "text": "Index updates",
            "group": "Topics"
          },
          {
            "id": "p7-s4-i13",
            "text": "Index persistence",
            "group": "Topics"
          },
          {
            "id": "p7-s4-i14",
            "text": "Vector database scaling",
            "group": "Topics"
          }
        ]
      },
      {
        "id": "p7-s5",
        "title": "7.5 Retrieval strategies",
        "items": [
          {
            "id": "p7-s5-i1",
            "text": "Dense retrieval"
          },
          {
            "id": "p7-s5-i2",
            "text": "Sparse retrieval"
          },
          {
            "id": "p7-s5-i3",
            "text": "BM25"
          },
          {
            "id": "p7-s5-i4",
            "text": "Hybrid search"
          },
          {
            "id": "p7-s5-i5",
            "text": "Metadata filtering"
          },
          {
            "id": "p7-s5-i6",
            "text": "Query rewriting"
          },
          {
            "id": "p7-s5-i7",
            "text": "Multi-query retrieval"
          },
          {
            "id": "p7-s5-i8",
            "text": "Contextual retrieval"
          },
          {
            "id": "p7-s5-i9",
            "text": "Reranking"
          },
          {
            "id": "p7-s5-i10",
            "text": "Top-K retrieval"
          },
          {
            "id": "p7-s5-i11",
            "text": "Similarity thresholds"
          }
        ]
      },
      {
        "id": "p7-s6",
        "title": "7.6 Advanced RAG",
        "items": [
          {
            "id": "p7-s6-i1",
            "text": "Parent document retrieval"
          },
          {
            "id": "p7-s6-i2",
            "text": "Contextual compression"
          },
          {
            "id": "p7-s6-i3",
            "text": "Multi-hop retrieval"
          },
          {
            "id": "p7-s6-i4",
            "text": "Query decomposition"
          },
          {
            "id": "p7-s6-i5",
            "text": "HyDE"
          },
          {
            "id": "p7-s6-i6",
            "text": "Graph RAG fundamentals"
          },
          {
            "id": "p7-s6-i7",
            "text": "Agentic RAG"
          },
          {
            "id": "p7-s6-i8",
            "text": "Knowledge graphs"
          },
          {
            "id": "p7-s6-i9",
            "text": "Retrieval evaluation"
          }
        ]
      },
      {
        "id": "p7-s7",
        "title": "7.7 RAG evaluation",
        "items": [
          {
            "id": "p7-s7-i1",
            "text": "Retrieval precision"
          },
          {
            "id": "p7-s7-i2",
            "text": "Retrieval recall"
          },
          {
            "id": "p7-s7-i3",
            "text": "Context relevance"
          },
          {
            "id": "p7-s7-i4",
            "text": "Faithfulness"
          },
          {
            "id": "p7-s7-i5",
            "text": "Answer relevance"
          },
          {
            "id": "p7-s7-i6",
            "text": "Groundedness"
          },
          {
            "id": "p7-s7-i7",
            "text": "RAGAS"
          },
          {
            "id": "p7-s7-i8",
            "text": "Golden datasets"
          },
          {
            "id": "p7-s7-i9",
            "text": "Human evaluation"
          },
          {
            "id": "p7-s7-i10",
            "text": "Latency and cost measurement"
          }
        ]
      },
      {
        "id": "p7-s8",
        "title": "🛠️ Project: Enterprise Document Intelligence Assistant",
        "items": [
          {
            "id": "p7-s8-i1",
            "text": "Document ingestion"
          },
          {
            "id": "p7-s8-i2",
            "text": "Chunking"
          },
          {
            "id": "p7-s8-i3",
            "text": "Embeddings"
          },
          {
            "id": "p7-s8-i4",
            "text": "Vector search"
          },
          {
            "id": "p7-s8-i5",
            "text": "Retrieval"
          },
          {
            "id": "p7-s8-i6",
            "text": "Generation"
          },
          {
            "id": "p7-s8-i7",
            "text": "Source citations"
          },
          {
            "id": "p7-s8-i8",
            "text": "Evaluation"
          }
        ]
      }
    ],
    "resources": [
      {
        "title": "LangChain documentation",
        "url": "",
        "note": ""
      },
      {
        "title": "LlamaIndex documentation",
        "url": "",
        "note": ""
      },
      {
        "title": "Chroma documentation",
        "url": "",
        "note": ""
      },
      {
        "title": "FAISS documentation",
        "url": "",
        "note": ""
      },
      {
        "title": "Ragas evaluation framework",
        "url": "",
        "note": ""
      },
      {
        "title": "Pinecone Learning Centre",
        "url": "",
        "note": ""
      }
    ],
    "assignments": [],
    "note": "🔐 **Note:** For enterprise RAG, also consider fine-grained authorization (who is allowed to retrieve which documents) — see Part 12 (tenant isolation, secure ingestion)."
  },
  {
    "id": "part-8",
    "number": 8,
    "title": "LangChain, LangGraph and AI Agents",
    "priority": "High",
    "type": "Essential for modern GenAI apps",
    "description": "Essential for modern GenAI applications. Once you understand LLMs and RAG, learn to build applications that make decisions, use tools and execute multi-step workflows.",
    "folder": "08-agents-langgraph-mcp/",
    "sections": [
      {
        "id": "p8-s1",
        "title": "8.1 LangChain",
        "items": [
          {
            "id": "p8-s1-i1",
            "text": "What is LangChain?"
          },
          {
            "id": "p8-s1-i2",
            "text": "LangChain architecture"
          },
          {
            "id": "p8-s1-i3",
            "text": "Chat models"
          },
          {
            "id": "p8-s1-i4",
            "text": "Prompt templates"
          },
          {
            "id": "p8-s1-i5",
            "text": "Output parsers"
          },
          {
            "id": "p8-s1-i6",
            "text": "Document loaders"
          },
          {
            "id": "p8-s1-i7",
            "text": "Text splitters"
          },
          {
            "id": "p8-s1-i8",
            "text": "Embeddings"
          },
          {
            "id": "p8-s1-i9",
            "text": "Retrievers"
          },
          {
            "id": "p8-s1-i10",
            "text": "Chains"
          },
          {
            "id": "p8-s1-i11",
            "text": "Runnable interfaces"
          },
          {
            "id": "p8-s1-i12",
            "text": "LCEL (LangChain Expression Language)"
          },
          {
            "id": "p8-s1-i13",
            "text": "Tool integration"
          },
          {
            "id": "p8-s1-i14",
            "text": "Conversation history"
          },
          {
            "id": "p8-s1-i15",
            "text": "Memory concepts"
          },
          {
            "id": "p8-s1-i16",
            "text": "Error handling"
          }
        ]
      },
      {
        "id": "p8-s2",
        "title": "8.2 AI Agents",
        "items": [
          {
            "id": "p8-s2-i1",
            "text": "What is an AI agent?"
          },
          {
            "id": "p8-s2-i2",
            "text": "Traditional chatbot vs AI agent"
          },
          {
            "id": "p8-s2-i3",
            "text": "Agent architecture"
          },
          {
            "id": "p8-s2-i4",
            "text": "Agent reasoning and action loops"
          },
          {
            "id": "p8-s2-i5",
            "text": "Tools and tool calling"
          },
          {
            "id": "p8-s2-i6",
            "text": "Function calling"
          },
          {
            "id": "p8-s2-i7",
            "text": "Tool selection"
          },
          {
            "id": "p8-s2-i8",
            "text": "Structured outputs"
          },
          {
            "id": "p8-s2-i9",
            "text": "Agent state"
          },
          {
            "id": "p8-s2-i10",
            "text": "Short-term and long-term memory"
          },
          {
            "id": "p8-s2-i11",
            "text": "Agent planning"
          },
          {
            "id": "p8-s2-i12",
            "text": "Human-in-the-loop"
          },
          {
            "id": "p8-s2-i13",
            "text": "Agent termination conditions"
          },
          {
            "id": "p8-s2-i14",
            "text": "Agent error handling"
          },
          {
            "id": "p8-s2-i15",
            "text": "Agent observability"
          }
        ]
      },
      {
        "id": "p8-s3",
        "title": "8.3 LangGraph",
        "items": [
          {
            "id": "p8-s3-i1",
            "text": "What is LangGraph?"
          },
          {
            "id": "p8-s3-i2",
            "text": "Graph-based workflows"
          },
          {
            "id": "p8-s3-i3",
            "text": "StateGraph"
          },
          {
            "id": "p8-s3-i4",
            "text": "Nodes and edges"
          },
          {
            "id": "p8-s3-i5",
            "text": "Conditional edges"
          },
          {
            "id": "p8-s3-i6",
            "text": "State management"
          },
          {
            "id": "p8-s3-i7",
            "text": "Reducers"
          },
          {
            "id": "p8-s3-i8",
            "text": "Checkpointing"
          },
          {
            "id": "p8-s3-i9",
            "text": "Persistence"
          },
          {
            "id": "p8-s3-i10",
            "text": "Interrupts"
          },
          {
            "id": "p8-s3-i11",
            "text": "Human approval workflows"
          },
          {
            "id": "p8-s3-i12",
            "text": "Subgraphs"
          },
          {
            "id": "p8-s3-i13",
            "text": "Parallel execution"
          },
          {
            "id": "p8-s3-i14",
            "text": "Cycles"
          },
          {
            "id": "p8-s3-i15",
            "text": "Multi-agent orchestration"
          }
        ]
      },
      {
        "id": "p8-s4",
        "title": "8.4 Multi-agent systems",
        "items": [
          {
            "id": "p8-s4-i1",
            "text": "Single-agent vs multi-agent systems"
          },
          {
            "id": "p8-s4-i2",
            "text": "Supervisor architecture"
          },
          {
            "id": "p8-s4-i3",
            "text": "Sequential agents"
          },
          {
            "id": "p8-s4-i4",
            "text": "Parallel agents"
          },
          {
            "id": "p8-s4-i5",
            "text": "Hierarchical agents"
          },
          {
            "id": "p8-s4-i6",
            "text": "Agent communication"
          },
          {
            "id": "p8-s4-i7",
            "text": "Task delegation"
          },
          {
            "id": "p8-s4-i8",
            "text": "Shared state"
          },
          {
            "id": "p8-s4-i9",
            "text": "Agent coordination"
          },
          {
            "id": "p8-s4-i10",
            "text": "Failure recovery"
          },
          {
            "id": "p8-s4-i11",
            "text": "Evaluation of agent workflows"
          }
        ]
      },
      {
        "id": "p8-s5",
        "title": "8.5 Model Context Protocol (MCP)",
        "items": [
          {
            "id": "p8-s5-i1",
            "text": "What is MCP?"
          },
          {
            "id": "p8-s5-i2",
            "text": "Why MCP exists"
          },
          {
            "id": "p8-s5-i3",
            "text": "MCP architecture"
          },
          {
            "id": "p8-s5-i4",
            "text": "MCP host, client and server"
          },
          {
            "id": "p8-s5-i5",
            "text": "Tools"
          },
          {
            "id": "p8-s5-i6",
            "text": "Resources"
          },
          {
            "id": "p8-s5-i7",
            "text": "Prompts"
          },
          {
            "id": "p8-s5-i8",
            "text": "JSON-RPC fundamentals"
          },
          {
            "id": "p8-s5-i9",
            "text": "MCP transports"
          },
          {
            "id": "p8-s5-i10",
            "text": "Local and remote MCP servers"
          },
          {
            "id": "p8-s5-i11",
            "text": "Authentication and authorization"
          },
          {
            "id": "p8-s5-i12",
            "text": "Building a basic MCP server"
          },
          {
            "id": "p8-s5-i13",
            "text": "Connecting an AI application to MCP tools"
          },
          {
            "id": "p8-s5-i14",
            "text": "Security considerations"
          }
        ]
      },
      {
        "id": "p8-s6",
        "title": "8.6 Agentic design patterns",
        "items": [
          {
            "id": "p8-s6-i1",
            "text": "Routing"
          },
          {
            "id": "p8-s6-i2",
            "text": "Prompt chaining"
          },
          {
            "id": "p8-s6-i3",
            "text": "Parallelization"
          },
          {
            "id": "p8-s6-i4",
            "text": "Orchestrator-worker"
          },
          {
            "id": "p8-s6-i5",
            "text": "Evaluator-optimizer"
          },
          {
            "id": "p8-s6-i6",
            "text": "Reflection"
          },
          {
            "id": "p8-s6-i7",
            "text": "Tool-use loops"
          },
          {
            "id": "p8-s6-i8",
            "text": "Planning and execution"
          },
          {
            "id": "p8-s6-i9",
            "text": "Human approval"
          },
          {
            "id": "p8-s6-i10",
            "text": "Workflow vs autonomous agent"
          }
        ]
      },
      {
        "id": "p8-s7",
        "title": "8.7 Guardrails and reliability",
        "items": [
          {
            "id": "p8-s7-i1",
            "text": "Input validation"
          },
          {
            "id": "p8-s7-i2",
            "text": "Output validation"
          },
          {
            "id": "p8-s7-i3",
            "text": "Prompt injection protection"
          },
          {
            "id": "p8-s7-i4",
            "text": "Sensitive data handling"
          },
          {
            "id": "p8-s7-i5",
            "text": "Content moderation"
          },
          {
            "id": "p8-s7-i6",
            "text": "Tool permission restrictions"
          },
          {
            "id": "p8-s7-i7",
            "text": "Retry strategies"
          },
          {
            "id": "p8-s7-i8",
            "text": "Timeouts"
          },
          {
            "id": "p8-s7-i9",
            "text": "Maximum iteration limits"
          },
          {
            "id": "p8-s7-i10",
            "text": "Fallback models"
          },
          {
            "id": "p8-s7-i11",
            "text": "Audit logging"
          }
        ]
      }
    ],
    "resources": [
      {
        "title": "LangChain Academy — hands-on courses",
        "url": "",
        "note": ""
      },
      {
        "title": "LangGraph documentation — agent workflows",
        "url": "",
        "note": ""
      },
      {
        "title": "Hugging Face Agents Course — agent fundamentals",
        "url": "",
        "note": ""
      },
      {
        "title": "MCP official documentation — concepts and implementation",
        "url": "",
        "note": ""
      },
      {
        "title": "Anthropic — *Building Effective Agents* — agent design principles",
        "url": "",
        "note": ""
      }
    ],
    "assignments": [
      {
        "id": "p8-a1",
        "text": "AI research assistant"
      },
      {
        "id": "p8-a2",
        "text": "AI customer support agent"
      },
      {
        "id": "p8-a3",
        "text": "Multi-agent code review assistant"
      },
      {
        "id": "p8-a4",
        "text": "Agent that queries a database using approved tools"
      },
      {
        "id": "p8-a5",
        "text": "MCP-powered assistant that interacts with external services"
      }
    ],
    "note": ""
  },
  {
    "id": "part-9",
    "number": 9,
    "title": "Backend Development for AI Applications",
    "priority": "High",
    "type": "Must complete for AI jobs",
    "description": "Must complete for AI engineering jobs. An AI engineer is also a software developer. You must know how to expose AI functionality through reliable backend services.",
    "folder": "09-backend-fastapi/",
    "sections": [
      {
        "id": "p9-s1",
        "title": "9.1 FastAPI",
        "items": [
          {
            "id": "p9-s1-i1",
            "text": "Introduction to FastAPI"
          },
          {
            "id": "p9-s1-i2",
            "text": "ASGI fundamentals"
          },
          {
            "id": "p9-s1-i3",
            "text": "Creating applications"
          },
          {
            "id": "p9-s1-i4",
            "text": "API routes"
          },
          {
            "id": "p9-s1-i5",
            "text": "GET, POST, PUT, PATCH and DELETE"
          },
          {
            "id": "p9-s1-i6",
            "text": "Path parameters"
          },
          {
            "id": "p9-s1-i7",
            "text": "Query parameters"
          },
          {
            "id": "p9-s1-i8",
            "text": "Request bodies"
          },
          {
            "id": "p9-s1-i9",
            "text": "Pydantic models"
          },
          {
            "id": "p9-s1-i10",
            "text": "Request validation"
          },
          {
            "id": "p9-s1-i11",
            "text": "Response models"
          },
          {
            "id": "p9-s1-i12",
            "text": "HTTP status codes"
          },
          {
            "id": "p9-s1-i13",
            "text": "Exception handling"
          },
          {
            "id": "p9-s1-i14",
            "text": "Dependency injection"
          },
          {
            "id": "p9-s1-i15",
            "text": "Middleware"
          },
          {
            "id": "p9-s1-i16",
            "text": "CORS"
          },
          {
            "id": "p9-s1-i17",
            "text": "Authentication"
          },
          {
            "id": "p9-s1-i18",
            "text": "JWT"
          },
          {
            "id": "p9-s1-i19",
            "text": "OAuth2 basics"
          },
          {
            "id": "p9-s1-i20",
            "text": "File uploads"
          },
          {
            "id": "p9-s1-i21",
            "text": "Background tasks"
          },
          {
            "id": "p9-s1-i22",
            "text": "Async endpoints"
          },
          {
            "id": "p9-s1-i23",
            "text": "API documentation with Swagger"
          },
          {
            "id": "p9-s1-i24",
            "text": "Testing with pytest"
          },
          {
            "id": "p9-s1-i25",
            "text": "Application configuration"
          }
        ]
      },
      {
        "id": "p9-s2",
        "title": "9.2 REST API fundamentals",
        "items": [
          {
            "id": "p9-s2-i1",
            "text": "REST architecture"
          },
          {
            "id": "p9-s2-i2",
            "text": "HTTP methods"
          },
          {
            "id": "p9-s2-i3",
            "text": "HTTP headers"
          },
          {
            "id": "p9-s2-i4",
            "text": "Request and response lifecycle"
          },
          {
            "id": "p9-s2-i5",
            "text": "JSON"
          },
          {
            "id": "p9-s2-i6",
            "text": "Status codes"
          },
          {
            "id": "p9-s2-i7",
            "text": "Statelessness"
          },
          {
            "id": "p9-s2-i8",
            "text": "Idempotency"
          },
          {
            "id": "p9-s2-i9",
            "text": "Pagination"
          },
          {
            "id": "p9-s2-i10",
            "text": "Filtering"
          },
          {
            "id": "p9-s2-i11",
            "text": "Sorting"
          },
          {
            "id": "p9-s2-i12",
            "text": "API versioning"
          },
          {
            "id": "p9-s2-i13",
            "text": "Rate limiting"
          },
          {
            "id": "p9-s2-i14",
            "text": "Authentication vs authorization"
          },
          {
            "id": "p9-s2-i15",
            "text": "API security"
          }
        ]
      },
      {
        "id": "p9-s3",
        "title": "9.3 Database fundamentals",
        "items": [
          {
            "id": "p9-s3-i1",
            "text": "Tables and relationships",
            "group": "SQL and relational databases"
          },
          {
            "id": "p9-s3-i2",
            "text": "Primary keys and foreign keys",
            "group": "SQL and relational databases"
          },
          {
            "id": "p9-s3-i3",
            "text": "Joins",
            "group": "SQL and relational databases"
          },
          {
            "id": "p9-s3-i4",
            "text": "Subqueries",
            "group": "SQL and relational databases"
          },
          {
            "id": "p9-s3-i5",
            "text": "Aggregate functions",
            "group": "SQL and relational databases"
          },
          {
            "id": "p9-s3-i6",
            "text": "Indexes",
            "group": "SQL and relational databases"
          },
          {
            "id": "p9-s3-i7",
            "text": "Transactions",
            "group": "SQL and relational databases"
          },
          {
            "id": "p9-s3-i8",
            "text": "ACID properties",
            "group": "SQL and relational databases"
          },
          {
            "id": "p9-s3-i9",
            "text": "Normalization",
            "group": "SQL and relational databases"
          },
          {
            "id": "p9-s3-i10",
            "text": "Query optimization",
            "group": "SQL and relational databases"
          },
          {
            "id": "p9-s3-i11",
            "text": "Connection pooling",
            "group": "SQL and relational databases"
          },
          {
            "id": "p9-s3-i12",
            "text": "PostgreSQL",
            "group": "Databases for AI applications"
          },
          {
            "id": "p9-s3-i13",
            "text": "JSONB",
            "group": "Databases for AI applications"
          },
          {
            "id": "p9-s3-i14",
            "text": "pgvector",
            "group": "Databases for AI applications"
          },
          {
            "id": "p9-s3-i15",
            "text": "Redis",
            "group": "Databases for AI applications"
          },
          {
            "id": "p9-s3-i16",
            "text": "MongoDB fundamentals",
            "group": "Databases for AI applications"
          },
          {
            "id": "p9-s3-i17",
            "text": "Vector database integration",
            "group": "Databases for AI applications"
          }
        ]
      },
      {
        "id": "p9-s4",
        "title": "9.4 Software engineering practices",
        "items": [
          {
            "id": "p9-s4-i1",
            "text": "Clean code"
          },
          {
            "id": "p9-s4-i2",
            "text": "SOLID principles"
          },
          {
            "id": "p9-s4-i3",
            "text": "Modular architecture"
          },
          {
            "id": "p9-s4-i4",
            "text": "Design patterns"
          },
          {
            "id": "p9-s4-i5",
            "text": "Logging"
          },
          {
            "id": "p9-s4-i6",
            "text": "Unit testing"
          },
          {
            "id": "p9-s4-i7",
            "text": "Integration testing"
          },
          {
            "id": "p9-s4-i8",
            "text": "Dependency management"
          },
          {
            "id": "p9-s4-i9",
            "text": "Environment variables"
          },
          {
            "id": "p9-s4-i10",
            "text": "Secrets management"
          },
          {
            "id": "p9-s4-i11",
            "text": "Configuration management"
          },
          {
            "id": "p9-s4-i12",
            "text": "Git branching and pull requests"
          },
          {
            "id": "p9-s4-i13",
            "text": "Code reviews"
          }
        ]
      },
      {
        "id": "p9-s5",
        "title": "🛠️ Project",
        "items": [
          {
            "id": "p9-s5-i1",
            "text": "Build an **AI-powered backend** with FastAPI, PostgreSQL, authentication, document upload and LLM integration"
          }
        ]
      }
    ],
    "resources": [
      {
        "title": "FastAPI official tutorial",
        "url": "https://fastapi.tiangolo.com/tutorial/",
        "note": ""
      },
      {
        "title": "Pydantic documentation",
        "url": "",
        "note": ""
      },
      {
        "title": "PostgreSQL tutorial",
        "url": "",
        "note": ""
      },
      {
        "title": "SQLBolt",
        "url": "",
        "note": ""
      },
      {
        "title": "Pytest documentation",
        "url": "",
        "note": ""
      },
      {
        "title": "Redis documentation",
        "url": "",
        "note": ""
      }
    ],
    "assignments": [],
    "note": ""
  },
  {
    "id": "part-10",
    "number": 10,
    "title": "MLOps and AI Application Deployment",
    "priority": "Medium",
    "type": "Production engineering",
    "description": "Important for production engineering. Building a model or calling an LLM is only one part of the job. You should know how to deploy, monitor and maintain AI systems.",
    "folder": "10-mlops-deployment/",
    "sections": [
      {
        "id": "p10-s1",
        "title": "10.1 Docker",
        "items": [
          {
            "id": "p10-s1-i1",
            "text": "What is containerization?"
          },
          {
            "id": "p10-s1-i2",
            "text": "Containers vs virtual machines"
          },
          {
            "id": "p10-s1-i3",
            "text": "Docker architecture"
          },
          {
            "id": "p10-s1-i4",
            "text": "Docker images"
          },
          {
            "id": "p10-s1-i5",
            "text": "Docker containers"
          },
          {
            "id": "p10-s1-i6",
            "text": "Dockerfile"
          },
          {
            "id": "p10-s1-i7",
            "text": "Docker commands"
          },
          {
            "id": "p10-s1-i8",
            "text": "Docker Compose"
          },
          {
            "id": "p10-s1-i9",
            "text": "Environment variables"
          },
          {
            "id": "p10-s1-i10",
            "text": "Container networking"
          },
          {
            "id": "p10-s1-i11",
            "text": "Persistent volumes"
          },
          {
            "id": "p10-s1-i12",
            "text": "Container registries"
          },
          {
            "id": "p10-s1-i13",
            "text": "Multi-stage builds"
          },
          {
            "id": "p10-s1-i14",
            "text": "Container security"
          }
        ]
      },
      {
        "id": "p10-s2",
        "title": "10.2 CI/CD",
        "items": [
          {
            "id": "p10-s2-i1",
            "text": "What is CI/CD?"
          },
          {
            "id": "p10-s2-i2",
            "text": "Continuous Integration"
          },
          {
            "id": "p10-s2-i3",
            "text": "Continuous Delivery"
          },
          {
            "id": "p10-s2-i4",
            "text": "Continuous Deployment"
          },
          {
            "id": "p10-s2-i5",
            "text": "GitHub Actions"
          },
          {
            "id": "p10-s2-i6",
            "text": "Workflow files"
          },
          {
            "id": "p10-s2-i7",
            "text": "Jobs and steps"
          },
          {
            "id": "p10-s2-i8",
            "text": "Build pipelines"
          },
          {
            "id": "p10-s2-i9",
            "text": "Testing automation"
          },
          {
            "id": "p10-s2-i10",
            "text": "Docker image builds"
          },
          {
            "id": "p10-s2-i11",
            "text": "Deployment automation"
          },
          {
            "id": "p10-s2-i12",
            "text": "Secrets in CI/CD"
          },
          {
            "id": "p10-s2-i13",
            "text": "Rollbacks"
          }
        ]
      },
      {
        "id": "p10-s3",
        "title": "10.3 ML model lifecycle",
        "items": [
          {
            "id": "p10-s3-i1",
            "text": "Experiment tracking"
          },
          {
            "id": "p10-s3-i2",
            "text": "Dataset versioning"
          },
          {
            "id": "p10-s3-i3",
            "text": "Model versioning"
          },
          {
            "id": "p10-s3-i4",
            "text": "Model registry"
          },
          {
            "id": "p10-s3-i5",
            "text": "Model deployment"
          },
          {
            "id": "p10-s3-i6",
            "text": "Model serving"
          },
          {
            "id": "p10-s3-i7",
            "text": "Batch inference"
          },
          {
            "id": "p10-s3-i8",
            "text": "Real-time inference"
          },
          {
            "id": "p10-s3-i9",
            "text": "Model monitoring"
          },
          {
            "id": "p10-s3-i10",
            "text": "Model drift"
          },
          {
            "id": "p10-s3-i11",
            "text": "Data drift"
          },
          {
            "id": "p10-s3-i12",
            "text": "Concept drift"
          },
          {
            "id": "p10-s3-i13",
            "text": "Model retraining"
          },
          {
            "id": "p10-s3-i14",
            "text": "Reproducibility"
          }
        ]
      },
      {
        "id": "p10-s4",
        "title": "10.4 LLMOps",
        "items": [
          {
            "id": "p10-s4-i1",
            "text": "Prompt versioning"
          },
          {
            "id": "p10-s4-i2",
            "text": "Model version management"
          },
          {
            "id": "p10-s4-i3",
            "text": "LLM evaluation pipelines"
          },
          {
            "id": "p10-s4-i4",
            "text": "Token usage tracking"
          },
          {
            "id": "p10-s4-i5",
            "text": "Latency tracking"
          },
          {
            "id": "p10-s4-i6",
            "text": "Cost monitoring"
          },
          {
            "id": "p10-s4-i7",
            "text": "Trace collection"
          },
          {
            "id": "p10-s4-i8",
            "text": "Prompt and response logging"
          },
          {
            "id": "p10-s4-i9",
            "text": "RAG evaluation"
          },
          {
            "id": "p10-s4-i10",
            "text": "Agent execution tracing"
          },
          {
            "id": "p10-s4-i11",
            "text": "Production feedback loops"
          },
          {
            "id": "p10-s4-i12",
            "text": "Regression testing for prompts"
          },
          {
            "id": "p10-s4-i13",
            "text": "Model fallback strategies"
          }
        ]
      },
      {
        "id": "p10-s5",
        "title": "10.5 Monitoring and observability",
        "items": [
          {
            "id": "p10-s5-i1",
            "text": "Application logs"
          },
          {
            "id": "p10-s5-i2",
            "text": "Metrics"
          },
          {
            "id": "p10-s5-i3",
            "text": "Distributed tracing"
          },
          {
            "id": "p10-s5-i4",
            "text": "Error tracking"
          },
          {
            "id": "p10-s5-i5",
            "text": "Latency monitoring"
          },
          {
            "id": "p10-s5-i6",
            "text": "Throughput"
          },
          {
            "id": "p10-s5-i7",
            "text": "Resource utilization"
          },
          {
            "id": "p10-s5-i8",
            "text": "Model performance monitoring"
          },
          {
            "id": "p10-s5-i9",
            "text": "Alerting"
          },
          {
            "id": "p10-s5-i10",
            "text": "Dashboards"
          }
        ]
      }
    ],
    "resources": [
      {
        "title": "Docker \"Getting Started\"",
        "url": "",
        "note": ""
      },
      {
        "title": "GitHub Actions documentation",
        "url": "",
        "note": ""
      },
      {
        "title": "MLflow",
        "url": "",
        "note": ""
      },
      {
        "title": "Evidently AI",
        "url": "",
        "note": ""
      },
      {
        "title": "LangSmith",
        "url": "",
        "note": ""
      },
      {
        "title": "OpenTelemetry",
        "url": "",
        "note": ""
      }
    ],
    "assignments": [
      {
        "id": "p10-a1",
        "text": "Take your RAG application → **containerize it → automate tests → deploy it → add logging, tracing and cost monitoring**"
      }
    ],
    "note": ""
  },
  {
    "id": "part-11",
    "number": 11,
    "title": "AWS for AI Engineering",
    "priority": "High",
    "type": "Your existing advantage",
    "description": "Your existing advantage. You already know AWS, so skip beginner cloud material. Focus on AI-specific architectures and production use cases.",
    "folder": "11-aws-for-ai/",
    "sections": [
      {
        "id": "p11-s1",
        "title": "11.1 Generative AI on AWS — Amazon Bedrock",
        "items": [
          {
            "id": "p11-s1-i1",
            "text": "Foundation models"
          },
          {
            "id": "p11-s1-i2",
            "text": "Bedrock Runtime"
          },
          {
            "id": "p11-s1-i3",
            "text": "Converse API"
          },
          {
            "id": "p11-s1-i4",
            "text": "Model invocation"
          },
          {
            "id": "p11-s1-i5",
            "text": "Streaming inference"
          },
          {
            "id": "p11-s1-i6",
            "text": "Prompt management"
          },
          {
            "id": "p11-s1-i7",
            "text": "Knowledge Bases"
          },
          {
            "id": "p11-s1-i8",
            "text": "Guardrails"
          },
          {
            "id": "p11-s1-i9",
            "text": "Agents for Amazon Bedrock"
          },
          {
            "id": "p11-s1-i10",
            "text": "Model evaluation"
          },
          {
            "id": "p11-s1-i11",
            "text": "Provisioned Throughput"
          },
          {
            "id": "p11-s1-i12",
            "text": "Model access and IAM permissions"
          },
          {
            "id": "p11-s1-i13",
            "text": "Cost optimization"
          }
        ]
      },
      {
        "id": "p11-s2",
        "title": "11.2 AWS AI infrastructure",
        "items": [
          {
            "id": "p11-s2-i1",
            "text": "Amazon SageMaker AI"
          },
          {
            "id": "p11-s2-i2",
            "text": "Training jobs"
          },
          {
            "id": "p11-s2-i3",
            "text": "Processing jobs"
          },
          {
            "id": "p11-s2-i4",
            "text": "Model registry"
          },
          {
            "id": "p11-s2-i5",
            "text": "Endpoints"
          },
          {
            "id": "p11-s2-i6",
            "text": "Batch transform"
          },
          {
            "id": "p11-s2-i7",
            "text": "SageMaker Pipelines"
          },
          {
            "id": "p11-s2-i8",
            "text": "Model Monitor"
          },
          {
            "id": "p11-s2-i9",
            "text": "Feature Store"
          },
          {
            "id": "p11-s2-i10",
            "text": "Clarify"
          },
          {
            "id": "p11-s2-i11",
            "text": "Hyperparameter tuning"
          },
          {
            "id": "p11-s2-i12",
            "text": "Model deployment"
          }
        ]
      },
      {
        "id": "p11-s3",
        "title": "11.3 Serverless AI architecture",
        "items": [
          {
            "id": "p11-s3-i1",
            "text": "Amazon S3"
          },
          {
            "id": "p11-s3-i2",
            "text": "AWS Lambda"
          },
          {
            "id": "p11-s3-i3",
            "text": "API Gateway"
          },
          {
            "id": "p11-s3-i4",
            "text": "DynamoDB"
          },
          {
            "id": "p11-s3-i5",
            "text": "EventBridge"
          },
          {
            "id": "p11-s3-i6",
            "text": "Step Functions"
          },
          {
            "id": "p11-s3-i7",
            "text": "SQS"
          },
          {
            "id": "p11-s3-i8",
            "text": "SNS"
          },
          {
            "id": "p11-s3-i9",
            "text": "CloudWatch"
          },
          {
            "id": "p11-s3-i10",
            "text": "IAM"
          },
          {
            "id": "p11-s3-i11",
            "text": "Secrets Manager"
          }
        ]
      },
      {
        "id": "p11-s4",
        "title": "11.4 AWS architecture patterns",
        "items": [
          {
            "id": "p11-s4-i1",
            "text": "Serverless RAG application"
          },
          {
            "id": "p11-s4-i2",
            "text": "Event-driven document ingestion"
          },
          {
            "id": "p11-s4-i3",
            "text": "Asynchronous AI processing"
          },
          {
            "id": "p11-s4-i4",
            "text": "Batch LLM processing"
          },
          {
            "id": "p11-s4-i5",
            "text": "Model inference endpoints"
          },
          {
            "id": "p11-s4-i6",
            "text": "Scalable AI APIs"
          },
          {
            "id": "p11-s4-i7",
            "text": "Monitoring and failure handling"
          },
          {
            "id": "p11-s4-i8",
            "text": "Cost-efficient model selection"
          },
          {
            "id": "p11-s4-i9",
            "text": "High availability and security"
          }
        ]
      },
      {
        "id": "p11-s5",
        "title": "🛠️ Project",
        "items": [
          {
            "id": "p11-s5-i1",
            "text": "Deploy your **Enterprise RAG Assistant** using AWS services, with proper access controls, monitoring and cost tracking"
          }
        ]
      }
    ],
    "resources": [
      {
        "title": "Amazon Bedrock documentation",
        "url": "",
        "note": ""
      },
      {
        "title": "Amazon SageMaker documentation",
        "url": "",
        "note": ""
      },
      {
        "title": "AWS Skill Builder",
        "url": "",
        "note": ""
      },
      {
        "title": "AWS Workshops",
        "url": "",
        "note": ""
      },
      {
        "title": "AWS Architecture Center",
        "url": "",
        "note": ""
      }
    ],
    "assignments": [],
    "note": ""
  },
  {
    "id": "part-12",
    "number": 12,
    "title": "AI Security, Responsible AI and Evaluation",
    "priority": "Medium",
    "type": "Production knowledge",
    "description": "Important production knowledge. A working AI application is not necessarily a safe or reliable one.",
    "folder": "12-security-evaluation/",
    "sections": [
      {
        "id": "p12-s1",
        "title": "12.1 AI security",
        "items": [
          {
            "id": "p12-s1-i1",
            "text": "Prompt injection"
          },
          {
            "id": "p12-s1-i2",
            "text": "Indirect prompt injection"
          },
          {
            "id": "p12-s1-i3",
            "text": "Data leakage"
          },
          {
            "id": "p12-s1-i4",
            "text": "Sensitive information exposure"
          },
          {
            "id": "p12-s1-i5",
            "text": "Insecure tool execution"
          },
          {
            "id": "p12-s1-i6",
            "text": "Excessive agent permissions"
          },
          {
            "id": "p12-s1-i7",
            "text": "Unsafe output handling"
          },
          {
            "id": "p12-s1-i8",
            "text": "API key protection"
          },
          {
            "id": "p12-s1-i9",
            "text": "Rate limiting"
          },
          {
            "id": "p12-s1-i10",
            "text": "Authentication and authorization"
          },
          {
            "id": "p12-s1-i11",
            "text": "Secure document ingestion"
          },
          {
            "id": "p12-s1-i12",
            "text": "Tenant isolation"
          }
        ]
      },
      {
        "id": "p12-s2",
        "title": "12.2 Responsible AI",
        "items": [
          {
            "id": "p12-s2-i1",
            "text": "Bias and fairness"
          },
          {
            "id": "p12-s2-i2",
            "text": "Explainability"
          },
          {
            "id": "p12-s2-i3",
            "text": "Transparency"
          },
          {
            "id": "p12-s2-i4",
            "text": "Privacy"
          },
          {
            "id": "p12-s2-i5",
            "text": "Accountability"
          },
          {
            "id": "p12-s2-i6",
            "text": "Human oversight"
          },
          {
            "id": "p12-s2-i7",
            "text": "Responsible model usage"
          },
          {
            "id": "p12-s2-i8",
            "text": "Data governance"
          }
        ]
      },
      {
        "id": "p12-s3",
        "title": "12.3 AI evaluation",
        "items": [
          {
            "id": "p12-s3-i1",
            "text": "Model accuracy"
          },
          {
            "id": "p12-s3-i2",
            "text": "Answer relevance"
          },
          {
            "id": "p12-s3-i3",
            "text": "Faithfulness"
          },
          {
            "id": "p12-s3-i4",
            "text": "Groundedness"
          },
          {
            "id": "p12-s3-i5",
            "text": "Retrieval quality"
          },
          {
            "id": "p12-s3-i6",
            "text": "Hallucination detection"
          },
          {
            "id": "p12-s3-i7",
            "text": "Benchmark datasets"
          },
          {
            "id": "p12-s3-i8",
            "text": "Human evaluation"
          },
          {
            "id": "p12-s3-i9",
            "text": "Automated evaluation"
          },
          {
            "id": "p12-s3-i10",
            "text": "Regression testing"
          },
          {
            "id": "p12-s3-i11",
            "text": "LLM-as-a-judge limitations"
          }
        ]
      }
    ],
    "resources": [
      {
        "title": "OWASP Top 10 for LLM Applications",
        "url": "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
        "note": ""
      },
      {
        "title": "NIST AI Risk Management Framework",
        "url": "",
        "note": ""
      },
      {
        "title": "Ragas",
        "url": "",
        "note": ""
      },
      {
        "title": "OpenAI Evals guide",
        "url": "",
        "note": ""
      }
    ],
    "assignments": [],
    "note": ""
  },
  {
    "id": "part-13",
    "number": 13,
    "title": "System Design for AI Applications",
    "priority": "Medium",
    "type": "Stronger engineering roles",
    "description": "Useful for moving from basic application development to stronger engineering roles.",
    "folder": "13-system-design/",
    "sections": [
      {
        "id": "p13-s1",
        "title": "13.1 Traditional system design",
        "items": [
          {
            "id": "p13-s1-i1",
            "text": "Client-server architecture"
          },
          {
            "id": "p13-s1-i2",
            "text": "Monolith vs microservices"
          },
          {
            "id": "p13-s1-i3",
            "text": "Load balancing"
          },
          {
            "id": "p13-s1-i4",
            "text": "Horizontal vs vertical scaling"
          },
          {
            "id": "p13-s1-i5",
            "text": "Caching"
          },
          {
            "id": "p13-s1-i6",
            "text": "Redis"
          },
          {
            "id": "p13-s1-i7",
            "text": "Database indexing"
          },
          {
            "id": "p13-s1-i8",
            "text": "SQL vs NoSQL"
          },
          {
            "id": "p13-s1-i9",
            "text": "Message queues"
          },
          {
            "id": "p13-s1-i10",
            "text": "Event-driven architecture"
          },
          {
            "id": "p13-s1-i11",
            "text": "API gateways"
          },
          {
            "id": "p13-s1-i12",
            "text": "Rate limiting"
          },
          {
            "id": "p13-s1-i13",
            "text": "Fault tolerance"
          },
          {
            "id": "p13-s1-i14",
            "text": "High availability"
          },
          {
            "id": "p13-s1-i15",
            "text": "Distributed systems fundamentals"
          },
          {
            "id": "p13-s1-i16",
            "text": "CAP theorem"
          },
          {
            "id": "p13-s1-i17",
            "text": "Consistency"
          },
          {
            "id": "p13-s1-i18",
            "text": "Scalability"
          }
        ]
      },
      {
        "id": "p13-s2",
        "title": "13.2 AI-specific system design",
        "items": [
          {
            "id": "p13-s2-i1",
            "text": "Design an LLM-powered chatbot"
          },
          {
            "id": "p13-s2-i2",
            "text": "Design a document processing pipeline"
          },
          {
            "id": "p13-s2-i3",
            "text": "Design a scalable RAG system"
          },
          {
            "id": "p13-s2-i4",
            "text": "Design a vector search service"
          },
          {
            "id": "p13-s2-i5",
            "text": "Design an AI customer support platform"
          },
          {
            "id": "p13-s2-i6",
            "text": "Design a multi-agent application"
          },
          {
            "id": "p13-s2-i7",
            "text": "Design an LLM API gateway"
          },
          {
            "id": "p13-s2-i8",
            "text": "Design an AI evaluation platform"
          },
          {
            "id": "p13-s2-i9",
            "text": "Design a recommendation system"
          },
          {
            "id": "p13-s2-i10",
            "text": "Design a model inference service"
          }
        ]
      },
      {
        "id": "p13-s3",
        "title": "13.3 AI performance and cost optimization",
        "items": [
          {
            "id": "p13-s3-i1",
            "text": "Prompt compression"
          },
          {
            "id": "p13-s3-i2",
            "text": "Context optimization"
          },
          {
            "id": "p13-s3-i3",
            "text": "Semantic caching"
          },
          {
            "id": "p13-s3-i4",
            "text": "Model routing"
          },
          {
            "id": "p13-s3-i5",
            "text": "Small vs large models"
          },
          {
            "id": "p13-s3-i6",
            "text": "Batch inference"
          },
          {
            "id": "p13-s3-i7",
            "text": "Streaming"
          },
          {
            "id": "p13-s3-i8",
            "text": "Parallel processing"
          },
          {
            "id": "p13-s3-i9",
            "text": "Token budgeting"
          },
          {
            "id": "p13-s3-i10",
            "text": "Retrieval optimization"
          },
          {
            "id": "p13-s3-i11",
            "text": "Embedding cost management"
          },
          {
            "id": "p13-s3-i12",
            "text": "Latency optimization"
          },
          {
            "id": "p13-s3-i13",
            "text": "Throughput optimization"
          }
        ]
      }
    ],
    "resources": [
      {
        "title": "System Design Primer",
        "url": "",
        "note": ""
      },
      {
        "title": "ByteByteGo",
        "url": "",
        "note": ""
      },
      {
        "title": "Hello Interview",
        "url": "",
        "note": ""
      },
      {
        "title": "Gaurav Sen",
        "url": "",
        "note": ""
      }
    ],
    "assignments": [],
    "note": ""
  },
  {
    "id": "part-14",
    "number": 14,
    "title": "Projects and Practical Implementation",
    "priority": "High",
    "type": "Portfolio",
    "description": "⚠️ Don't build all five. Four incomplete projects help less than two or three production-quality applications.",
    "folder": "14-projects/",
    "sections": [
      {
        "id": "p14-s1",
        "title": "Example resume entry (fill in after you've actually built and evaluated it)",
        "items": []
      }
    ],
    "resources": [],
    "assignments": [
      {
        "id": "p14-proj-1",
        "text": "1. SignalSleuth ⭐ (top recommendation)"
      },
      {
        "id": "p14-proj-2",
        "text": "2. CloudSpend Detective"
      },
      {
        "id": "p14-proj-3",
        "text": "3. SchemaGuard"
      },
      {
        "id": "p14-proj-4",
        "text": "4. EvidenceLens"
      },
      {
        "id": "p14-proj-5",
        "text": "5. AccessGraph"
      }
    ],
    "note": ""
  },
  {
    "id": "part-15",
    "number": 15,
    "title": "Technical Interview Syllabus",
    "priority": "High",
    "type": "Interview readiness",
    "description": "You should eventually be able to explain the following without depending on tutorials.",
    "folder": "15-interview-prep/",
    "sections": [],
    "resources": [],
    "assignments": [],
    "note": ""
  },
  {
    "id": "part-16",
    "number": 16,
    "title": "Optional Specializations",
    "priority": "Later",
    "type": "Based on job descriptions",
    "description": "After completing the core syllabus, explore these based on the job descriptions you encounter.",
    "folder": "16-specializations/",
    "sections": [
      {
        "id": "p16-s1",
        "title": "Computer Vision",
        "items": [
          {
            "id": "p16-s1-i1",
            "text": "Image classification"
          },
          {
            "id": "p16-s1-i2",
            "text": "Object detection"
          },
          {
            "id": "p16-s1-i3",
            "text": "Image segmentation"
          },
          {
            "id": "p16-s1-i4",
            "text": "YOLO"
          },
          {
            "id": "p16-s1-i5",
            "text": "OpenCV"
          },
          {
            "id": "p16-s1-i6",
            "text": "Vision Transformers"
          }
        ]
      },
      {
        "id": "p16-s2",
        "title": "Advanced MLOps",
        "items": [
          {
            "id": "p16-s2-i1",
            "text": "Kubeflow"
          },
          {
            "id": "p16-s2-i2",
            "text": "MLflow"
          },
          {
            "id": "p16-s2-i3",
            "text": "Kubernetes"
          },
          {
            "id": "p16-s2-i4",
            "text": "Feature stores"
          },
          {
            "id": "p16-s2-i5",
            "text": "Model registries"
          },
          {
            "id": "p16-s2-i6",
            "text": "Automated retraining"
          }
        ]
      },
      {
        "id": "p16-s3",
        "title": "Recommendation Systems",
        "items": [
          {
            "id": "p16-s3-i1",
            "text": "Collaborative filtering"
          },
          {
            "id": "p16-s3-i2",
            "text": "Content-based filtering"
          },
          {
            "id": "p16-s3-i3",
            "text": "Matrix factorization"
          },
          {
            "id": "p16-s3-i4",
            "text": "Ranking systems"
          },
          {
            "id": "p16-s3-i5",
            "text": "Personalization"
          }
        ]
      },
      {
        "id": "p16-s4",
        "title": "Advanced LLM Engineering",
        "items": [
          {
            "id": "p16-s4-i1",
            "text": "Fine-tuning"
          },
          {
            "id": "p16-s4-i2",
            "text": "LoRA and QLoRA"
          },
          {
            "id": "p16-s4-i3",
            "text": "Quantization"
          },
          {
            "id": "p16-s4-i4",
            "text": "PEFT"
          },
          {
            "id": "p16-s4-i5",
            "text": "Hugging Face Transformers"
          },
          {
            "id": "p16-s4-i6",
            "text": "vLLM and model serving"
          }
        ]
      }
    ],
    "resources": [
      {
        "title": "Ultralytics documentation",
        "url": "",
        "note": "Computer Vision"
      },
      {
        "title": "Kubeflow documentation",
        "url": "",
        "note": "Advanced MLOps"
      },
      {
        "title": "Google recommendation systems guide",
        "url": "",
        "note": "Recommendation Systems"
      },
      {
        "title": "Hugging Face PEFT",
        "url": "",
        "note": "Advanced LLM Engineering"
      }
    ],
    "assignments": [],
    "note": ""
  }
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    "id": "flagship-1",
    "number": 1,
    "name": "SignalSleuth",
    "tagline": "AI-powered ML incident investigator",
    "badge": "⭐ My top recommendation · Strong resume metrics",
    "problem": "A company has deployed 20 ML models. Suddenly one starts making inaccurate predictions. The engineering team needs to figure out what went wrong. Your application investigates the incident automatically.",
    "howItWorks": [
      "Monitor incoming model predictions",
      "Detect unusual prediction patterns and data drift",
      "Collect application logs, model metrics and pipeline events",
      "Retrieve relevant historical incidents and troubleshooting documentation",
      "An AI investigator identifies possible causes",
      "Generate an evidence-backed incident report",
      "Recommend remediation steps, requiring human approval before execution"
    ],
    "features": [],
    "techStack": [
      "ML monitoring: Python, Pandas, Evidently",
      "ML models: Scikit-learn",
      "Backend: FastAPI",
      "AI investigation: AWS Bedrock",
      "Knowledge retrieval: OpenSearch / FAISS",
      "Storage: S3, PostgreSQL",
      "Monitoring: CloudWatch",
      "Deployment: Docker, AWS"
    ],
    "metrics": [
      "Incident detection precision — How many alerts were actually valid",
      "Incident detection recall — How many injected incidents were detected",
      "Root-cause accuracy — How often the correct cause was identified",
      "Retrieval Recall@5 — Whether relevant historical incidents were retrieved",
      "Investigation time — Time saved compared with manual investigation",
      "Cost per investigation — Cost of using the AI system"
    ],
    "whyDifferent": ""
  },
  {
    "id": "flagship-2",
    "number": 2,
    "name": "CloudSpend Detective",
    "tagline": "AI cloud cost anomaly investigator",
    "badge": "Very practical business use case",
    "problem": "Companies spend thousands of dollars on cloud infrastructure. Sometimes costs suddenly increase, but engineers don't immediately know why. Build an AI system that investigates unexpected cloud spending.",
    "howItWorks": [
      "Ingest AWS billing and usage data",
      "Categorize costs by service, account, environment and resource",
      "Detect unusual spending patterns",
      "Compare current usage against historical baselines",
      "Retrieve AWS documentation and internal cost policies",
      "Generate an explanation for the cost increase",
      "Recommend cost-saving actions",
      "Estimate potential savings before approval"
    ],
    "features": [],
    "techStack": [
      "Python, Pandas, Scikit-learn",
      "AWS Cost and Usage Reports",
      "AWS Bedrock",
      "S3, Athena",
      "FastAPI",
      "PostgreSQL",
      "Streamlit or React",
      "Docker"
    ],
    "metrics": [
      "Cost anomaly detection precision and recall",
      "Average time to identify the source of an anomaly",
      "Estimated savings identified",
      "Percentage of recommendations supported by billing evidence",
      "Average investigation cost"
    ],
    "whyDifferent": "Combines traditional ML anomaly detection with GenAI explanations — not another chatbot that recommends generic AWS cost optimizations."
  },
  {
    "id": "flagship-3",
    "number": 3,
    "name": "SchemaGuard",
    "tagline": "AI-powered data pipeline failure investigator",
    "badge": "Strong backend + ML engineering project",
    "problem": "A data pipeline that worked yesterday suddenly fails today. A column disappeared, a data type changed, duplicate records appeared, or the incoming format changed. Build a system that detects and investigates these problems.",
    "howItWorks": [],
    "features": [
      "Upload CSV, JSON or Parquet datasets",
      "Automatically infer schemas",
      "Define data contracts",
      "Detect schema changes",
      "Detect missing values and duplicate records",
      "Identify distribution changes",
      "Trace failures to pipeline stages",
      "Use an LLM to explain the failure",
      "Generate a suggested fix",
      "Maintain historical incident records"
    ],
    "techStack": [
      "Python, Pandas, Great Expectations or Pandera, FastAPI, PostgreSQL, AWS S3, Bedrock, Docker"
    ],
    "metrics": [
      "Schema violation detection accuracy",
      "Data quality issue detection precision and recall",
      "Time to identify pipeline failures",
      "Percentage of generated fixes that pass validation",
      "False-positive alert rate"
    ],
    "whyDifferent": "Demonstrates data engineering, backend development, AI reasoning and practical ML monitoring in one application."
  },
  {
    "id": "flagship-4",
    "number": 4,
    "name": "EvidenceLens",
    "tagline": "AI research and fact-verification assistant",
    "badge": "",
    "problem": "People use AI to research topics, but AI can produce unsupported claims, outdated information and misleading summaries. Build a research assistant that doesn't simply generate answers — it **checks the evidence behind them**.",
    "howItWorks": [
      "User submits a research question",
      "The planner breaks it into smaller questions",
      "Research agents collect relevant sources",
      "The system extracts individual claims",
      "Each claim is matched against supporting or contradicting evidence",
      "Sources are scored for relevance and reliability",
      "The final report includes citations and uncertainty indicators",
      "Human approval is required before exporting the report"
    ],
    "features": [],
    "techStack": [
      "Python, LangGraph, FastAPI, LLM APIs, PostgreSQL, vector database, MCP, React"
    ],
    "metrics": [
      "Citation accuracy",
      "Claim support rate",
      "Unsupported claim rate",
      "Retrieval precision and recall",
      "Research completion time",
      "Human reviewer acceptance rate"
    ],
    "whyDifferent": "Instead of another multi-agent research demo, it focuses on evidence quality and verifiability."
  },
  {
    "id": "flagship-5",
    "number": 5,
    "name": "AccessGraph",
    "tagline": "AI-powered permission and access-risk analyzer",
    "badge": "Unusual enterprise use case",
    "problem": "In large organizations, employees and applications have access to many resources, and some permissions may be unnecessary or overly broad. Build a system that analyzes access policies and explains potential security risks.",
    "howItWorks": [],
    "features": [
      "Upload IAM policies and access configurations",
      "Parse permissions and resources",
      "Build a permission relationship graph",
      "Identify wildcard permissions",
      "Detect excessive access",
      "Identify risky combinations of permissions",
      "Explain risks using an LLM",
      "Recommend least-privilege policy changes",
      "Compare the original and proposed policies",
      "Require human approval before changes"
    ],
    "techStack": [
      "Python, AWS IAM policy documents, NetworkX, FastAPI, AWS Bedrock, PostgreSQL, React"
    ],
    "metrics": [
      "Risk detection precision and recall",
      "Excessive permissions identified",
      "Percentage of generated policies passing validation",
      "Policy analysis latency",
      "Reduction in permissions in controlled test cases"
    ],
    "whyDifferent": ""
  }
];

export const PRODUCTION_CHECKLIST: TopicItem[] = [
  {
    "id": "p14-prod-1",
    "text": "Proper GitHub repository and architecture diagram"
  },
  {
    "id": "p14-prod-2",
    "text": "Clean Python package structure rather than one large notebook"
  },
  {
    "id": "p14-prod-3",
    "text": "REST APIs with FastAPI and input validation"
  },
  {
    "id": "p14-prod-4",
    "text": "Database schema and persistent storage"
  },
  {
    "id": "p14-prod-5",
    "text": "Authentication and authorization"
  },
  {
    "id": "p14-prod-6",
    "text": "Dockerized deployment"
  },
  {
    "id": "p14-prod-7",
    "text": "Unit and integration tests"
  },
  {
    "id": "p14-prod-8",
    "text": "CI/CD pipeline"
  },
  {
    "id": "p14-prod-9",
    "text": "Logging, monitoring and error handling"
  },
  {
    "id": "p14-prod-10",
    "text": "Evaluation dataset and reproducible benchmark"
  },
  {
    "id": "p14-prod-11",
    "text": "Live demo or recorded walkthrough"
  },
  {
    "id": "p14-prod-12",
    "text": "README explaining architecture, trade-offs and limitations"
  }
];

export const INTERVIEW_AREAS: InterviewArea[] = [
  {
    "id": "int-area-1",
    "area": "Python",
    "topics": "OOP, decorators, generators, GIL, async, memory management"
  },
  {
    "id": "int-area-2",
    "area": "ML",
    "topics": "Algorithms, overfitting, regularization, evaluation metrics"
  },
  {
    "id": "int-area-3",
    "area": "Deep Learning",
    "topics": "Neural networks, backpropagation, CNN, Transformers"
  },
  {
    "id": "int-area-4",
    "area": "LLM",
    "topics": "Tokens, attention, context window, inference, hallucination"
  },
  {
    "id": "int-area-5",
    "area": "RAG",
    "topics": "Chunking, embeddings, retrieval, reranking, evaluation"
  },
  {
    "id": "int-area-6",
    "area": "Agents",
    "topics": "Tool calling, state, planning, orchestration, MCP"
  },
  {
    "id": "int-area-7",
    "area": "Backend",
    "topics": "REST APIs, FastAPI, SQL, authentication, testing"
  },
  {
    "id": "int-area-8",
    "area": "Cloud",
    "topics": "AWS Bedrock, Lambda, S3, SageMaker, IAM"
  },
  {
    "id": "int-area-9",
    "area": "MLOps",
    "topics": "Docker, CI/CD, model deployment, monitoring"
  },
  {
    "id": "int-area-10",
    "area": "System Design",
    "topics": "Scalability, caching, queues, fault tolerance, AI architecture"
  }
];

export const INTERVIEW_PRACTICE_QUESTIONS: TopicItem[] = [
  {
    "id": "int-q-1",
    "text": "Why did you choose a particular technology?"
  },
  {
    "id": "int-q-2",
    "text": "What alternatives did you consider?"
  },
  {
    "id": "int-q-3",
    "text": "What challenges did you face?"
  },
  {
    "id": "int-q-4",
    "text": "How did you debug failures?"
  },
  {
    "id": "int-q-5",
    "text": "How would you scale the application?"
  },
  {
    "id": "int-q-6",
    "text": "How would you improve reliability?"
  },
  {
    "id": "int-q-7",
    "text": "How would you optimize costs?"
  }
];

export const MASTER_CHECKLIST: MasterChecklistSection[] = [
  {
    "id": "master-1",
    "title": "1. Python Programming",
    "items": [
      {
        "id": "mc-master-1-1",
        "text": "Python syntax and data types"
      },
      {
        "id": "mc-master-1-2",
        "text": "Collections and comprehensions"
      },
      {
        "id": "mc-master-1-3",
        "text": "Functions and modular programming"
      },
      {
        "id": "mc-master-1-4",
        "text": "OOP and advanced OOP"
      },
      {
        "id": "mc-master-1-5",
        "text": "Exceptions and file handling"
      },
      {
        "id": "mc-master-1-6",
        "text": "Generators, decorators and iterators"
      },
      {
        "id": "mc-master-1-7",
        "text": "Async programming and concurrency"
      },
      {
        "id": "mc-master-1-8",
        "text": "Virtual environments and package management"
      }
    ]
  },
  {
    "id": "master-2",
    "title": "2. Mathematics and Statistics",
    "items": [
      {
        "id": "mc-master-2-1",
        "text": "Linear algebra"
      },
      {
        "id": "mc-master-2-2",
        "text": "Probability and distributions"
      },
      {
        "id": "mc-master-2-3",
        "text": "Descriptive and inferential statistics"
      },
      {
        "id": "mc-master-2-4",
        "text": "Calculus and derivatives"
      },
      {
        "id": "mc-master-2-5",
        "text": "Gradient descent and optimization"
      }
    ]
  },
  {
    "id": "master-3",
    "title": "3. Data Engineering Foundations",
    "items": [
      {
        "id": "mc-master-3-1",
        "text": "NumPy"
      },
      {
        "id": "mc-master-3-2",
        "text": "Pandas"
      },
      {
        "id": "mc-master-3-3",
        "text": "Data cleaning and preprocessing"
      },
      {
        "id": "mc-master-3-4",
        "text": "Data visualization"
      },
      {
        "id": "mc-master-3-5",
        "text": "EDA and feature engineering"
      }
    ]
  },
  {
    "id": "master-4",
    "title": "4. Machine Learning",
    "items": [
      {
        "id": "mc-master-4-1",
        "text": "Supervised learning"
      },
      {
        "id": "mc-master-4-2",
        "text": "Unsupervised learning"
      },
      {
        "id": "mc-master-4-3",
        "text": "Regression and classification algorithms"
      },
      {
        "id": "mc-master-4-4",
        "text": "Clustering and dimensionality reduction"
      },
      {
        "id": "mc-master-4-5",
        "text": "Model evaluation"
      },
      {
        "id": "mc-master-4-6",
        "text": "Overfitting and regularization"
      },
      {
        "id": "mc-master-4-7",
        "text": "Hyperparameter tuning"
      },
      {
        "id": "mc-master-4-8",
        "text": "Scikit-learn pipelines"
      }
    ]
  },
  {
    "id": "master-5",
    "title": "5. Deep Learning",
    "items": [
      {
        "id": "mc-master-5-1",
        "text": "Neural network fundamentals"
      },
      {
        "id": "mc-master-5-2",
        "text": "Activation and loss functions"
      },
      {
        "id": "mc-master-5-3",
        "text": "Forward and backward propagation"
      },
      {
        "id": "mc-master-5-4",
        "text": "CNN, RNN and LSTM"
      },
      {
        "id": "mc-master-5-5",
        "text": "Attention and Transformers"
      },
      {
        "id": "mc-master-5-6",
        "text": "PyTorch and training loops"
      }
    ]
  },
  {
    "id": "master-6",
    "title": "6. Generative AI",
    "items": [
      {
        "id": "mc-master-6-1",
        "text": "LLM fundamentals"
      },
      {
        "id": "mc-master-6-2",
        "text": "Transformer architecture"
      },
      {
        "id": "mc-master-6-3",
        "text": "Tokens and context windows"
      },
      {
        "id": "mc-master-6-4",
        "text": "Embeddings and similarity"
      },
      {
        "id": "mc-master-6-5",
        "text": "Prompt engineering"
      },
      {
        "id": "mc-master-6-6",
        "text": "LLM API integration"
      },
      {
        "id": "mc-master-6-7",
        "text": "Structured outputs and function calling"
      }
    ]
  },
  {
    "id": "master-7",
    "title": "7. RAG Engineering",
    "items": [
      {
        "id": "mc-master-7-1",
        "text": "Document ingestion"
      },
      {
        "id": "mc-master-7-2",
        "text": "Chunking strategies"
      },
      {
        "id": "mc-master-7-3",
        "text": "Embedding models"
      },
      {
        "id": "mc-master-7-4",
        "text": "Vector databases"
      },
      {
        "id": "mc-master-7-5",
        "text": "Dense and sparse retrieval"
      },
      {
        "id": "mc-master-7-6",
        "text": "Hybrid search and reranking"
      },
      {
        "id": "mc-master-7-7",
        "text": "Advanced RAG patterns"
      },
      {
        "id": "mc-master-7-8",
        "text": "RAG evaluation"
      }
    ]
  },
  {
    "id": "master-8",
    "title": "8. Agents and MCP",
    "items": [
      {
        "id": "mc-master-8-1",
        "text": "LangChain fundamentals"
      },
      {
        "id": "mc-master-8-2",
        "text": "Tool calling"
      },
      {
        "id": "mc-master-8-3",
        "text": "LangGraph architecture"
      },
      {
        "id": "mc-master-8-4",
        "text": "Agent state and memory"
      },
      {
        "id": "mc-master-8-5",
        "text": "Agent design patterns"
      },
      {
        "id": "mc-master-8-6",
        "text": "Multi-agent orchestration"
      },
      {
        "id": "mc-master-8-7",
        "text": "MCP architecture and implementation"
      },
      {
        "id": "mc-master-8-8",
        "text": "Guardrails and agent evaluation"
      }
    ]
  },
  {
    "id": "master-9",
    "title": "9. Backend Engineering",
    "items": [
      {
        "id": "mc-master-9-1",
        "text": "FastAPI"
      },
      {
        "id": "mc-master-9-2",
        "text": "REST APIs and HTTP"
      },
      {
        "id": "mc-master-9-3",
        "text": "Pydantic and validation"
      },
      {
        "id": "mc-master-9-4",
        "text": "PostgreSQL and SQL"
      },
      {
        "id": "mc-master-9-5",
        "text": "Authentication and authorization"
      },
      {
        "id": "mc-master-9-6",
        "text": "Testing and logging"
      },
      {
        "id": "mc-master-9-7",
        "text": "Redis and caching"
      }
    ]
  },
  {
    "id": "master-10",
    "title": "10. Cloud and MLOps",
    "items": [
      {
        "id": "mc-master-10-1",
        "text": "Docker"
      },
      {
        "id": "mc-master-10-2",
        "text": "GitHub Actions and CI/CD"
      },
      {
        "id": "mc-master-10-3",
        "text": "AWS Bedrock"
      },
      {
        "id": "mc-master-10-4",
        "text": "AWS Lambda and API Gateway"
      },
      {
        "id": "mc-master-10-5",
        "text": "SageMaker AI"
      },
      {
        "id": "mc-master-10-6",
        "text": "MLflow and experiment tracking"
      },
      {
        "id": "mc-master-10-7",
        "text": "Model monitoring and LLMOps"
      },
      {
        "id": "mc-master-10-8",
        "text": "Deployment and observability"
      }
    ]
  },
  {
    "id": "master-11",
    "title": "11. Security and System Design",
    "items": [
      {
        "id": "mc-master-11-1",
        "text": "LLM security and prompt injection"
      },
      {
        "id": "mc-master-11-2",
        "text": "Responsible AI"
      },
      {
        "id": "mc-master-11-3",
        "text": "Traditional system design"
      },
      {
        "id": "mc-master-11-4",
        "text": "AI system design"
      },
      {
        "id": "mc-master-11-5",
        "text": "Cost and latency optimization"
      }
    ]
  }
];
