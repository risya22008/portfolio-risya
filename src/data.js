/* All the words on the site live here. */
export const EMAIL = "risyaannisachairyah1411@gmail.com";
export const LINKS = {
  linkedin: "https://www.linkedin.com/in/risya-annisa-chairyah-027209335",
  github: "https://github.com/risya22008",
  whatsapp: "https://wa.me/6289623034199",
  cv: "./CV-Risya-Annisa-Chairyah.pdf"
};

/* The projects shown in the Projects window. */
export const PROJECTS = [
  {
    "id": "dr",
    "title": "Diabetic Retinopathy Detection",
    "type": "Machine learning",
    "figure": "98.1% accuracy",
    "img": null,
    "repo": "https://github.com/risya22008/DR-detection",
    "demo": null,
    "text": "A thesis project that screens retinal photographs for diabetic retinopathy. Three networks are trained with stratified 5-fold cross-validation, then combined through weighted soft voting. The output is calibrated, so a probability can be read as one.",
    "points": [
      "98.1% accuracy, 97.9% recall and 0.997 AUC on 568 held-out images",
      "EfficientNet-B3, ConvNeXt-Tiny and Swin-Tiny in one ensemble"
    ],
    "stack": [
      "Python",
      "PyTorch",
      "timm",
      "scikit-learn",
      "Streamlit"
    ],
    "ware": "Eye drops"
  },
  {
    "id": "kangbuah",
    "title": "Kang Buah",
    "type": "Web and backend",
    "figure": "10+ REST APIs",
    "img": "kangbuah.jpeg",
    "repo": "https://github.com/risya22008/KangBuah",
    "demo": null,
    "text": "A fruit marketplace connecting farmers and buyers, with ordering, sales analytics and fruit recognition. I worked on the backend.",
    "points": [
      "More than 10 REST APIs for orders and chat",
      "Real-time chat between customers and admins",
      "Sign-up with verified email through Firebase",
      "Firestore queries restructured to cut redundant reads"
    ],
    "stack": [
      "Node.js",
      "NestJS",
      "Firebase Auth",
      "Firestore",
      "Supabase",
      "REST APIs",
      "Postman"
    ],
    "ware": "Fruit crate"
  },
  {
    "id": "tanya",
    "title": "Tanya Berita",
    "type": "Web and backend",
    "figure": "Under 1.5 s replies",
    "img": "tanyaBerita.jpeg",
    "repo": "https://github.com/risya22008/TanyaBerita",
    "demo": null,
    "text": "A news platform you can question. Readers filter and search articles, then ask a chatbot that answers from the articles themselves.",
    "points": [
      "4 REST endpoints for lists, categories, articles and chat",
      "Deployed on Google Cloud Run, with replies under 1.5 seconds in testing"
    ],
    "stack": [
      "TypeScript",
      "Node.js",
      "Express.js",
      "React",
      "Vite",
      "OpenAI API",
      "Google Cloud",
      "REST APIs"
    ],
    "ware": "Newspaper"
  },
  {
    "id": "jurnal",
    "title": "Jurnal Bumil",
    "type": "Web and backend",
    "figure": "2 dashboards",
    "img": "jurnalBumil.jpeg",
    "repo": "https://github.com/risya22008/JurnalBumil",
    "demo": null,
    "text": "A pregnancy journal shared by mothers and their midwives. Mothers log daily complaints and follow their progress; midwives record check-ups.",
    "points": [
      "Separate dashboards for mothers and midwives",
      "Accounts verified by email"
    ],
    "stack": [
      "JavaScript",
      "Node.js",
      "Express.js",
      "React",
      "Firebase Auth",
      "Firestore",
      "Postman"
    ],
    "ware": "Milk tin"
  },
  {
    "id": "rag",
    "title": "RAG Chatbot for Skin Disease Q&A",
    "type": "Machine learning",
    "figure": "Sourced answers",
    "img": "chatbot-rag.jpeg",
    "repo": "https://github.com/risya22008/Chatbot-RAG",
    "demo": null,
    "text": "Answers questions about skin diseases from a document collection. Documents are embedded with MiniLM, stored in ChromaDB and passed to LLaMA 3.3, so replies stay grounded in their sources.",
    "points": [],
    "stack": [
      "Python",
      "FastAPI",
      "LangChain",
      "ChromaDB",
      "Hugging Face",
      "Groq API"
    ],
    "ware": "Skin balm"
  },
  {
    "id": "jawa",
    "title": "Javanese Manuscript Search",
    "type": "Web and backend",
    "figure": "3 ways to search",
    "img": "aksaraJawa.jpeg",
    "repo": "https://github.com/risya22008/Web-Pencarian-Aksara-Jawa",
    "demo": null,
    "text": "Looks up Javanese vocabulary by script, Latin transliteration or meaning, with example sentences. An RDF ontology links the words, so a search can follow how they relate.",
    "points": [],
    "stack": [
      "Python",
      "Streamlit",
      "RDF/OWL",
      "SPARQL",
      "GraphDB"
    ],
    "ware": "Herbal bottle"
  },
  {
    "id": "adhd",
    "title": "AttentionAid",
    "type": "Machine learning",
    "figure": "5 questionnaires",
    "img": "attentionaid.jpeg",
    "repo": "https://github.com/risya22008/mini-proyek-adhd",
    "demo": "https://mini-proyek-adhd-ti.streamlit.app/",
    "text": "Estimates ADHD risk from five psychological questionnaires, using Naive Bayes and K-Nearest Neighbors written from scratch. Meant as a first step before seeing a professional.",
    "points": [],
    "stack": [
      "Python",
      "Streamlit",
      "NumPy",
      "Pandas"
    ],
    "ware": "Mint jar"
  },
  {
    "id": "ecom",
    "title": "E-Commerce Customer Behavior",
    "type": "Data analysis",
    "figure": "19,916 transactions",
    "img": "e_commerce.jpeg",
    "repo": "https://github.com/risya22008/e-comerce_data-analisis",
    "demo": null,
    "text": "A sales dashboard covering 19,916 transactions from 4,338 customers. It tracks best sellers and monthly trends, then segments customers with RFM analysis and K-Means.",
    "points": [],
    "stack": [
      "Python",
      "Pandas",
      "Streamlit",
      "scikit-learn",
      "Seaborn",
      "Matplotlib"
    ],
    "ware": "Parcel"
  },
  {
    "id": "movie",
    "title": "Movie Trend Dashboard",
    "type": "Data analysis",
    "figure": "1,000 films",
    "img": "imdb.jpeg",
    "repo": "https://github.com/risya22008/dashboard_imdb_1000",
    "demo": null,
    "text": "Explores the IMDb Top 1000 by genre, rating, revenue, director and actor. The data was cleaned in Excel, stored in SQL Server and modelled in Power BI.",
    "points": [],
    "stack": [
      "Power BI",
      "SQL Server",
      "Excel"
    ],
    "ware": "Popcorn"
  },
  {
    "id": "bike",
    "title": "Bike Sharing Usage",
    "type": "Data analysis",
    "figure": "Hour by hour",
    "img": "bike_dashboard.jpeg",
    "repo": "https://github.com/risya22008/submission",
    "demo": null,
    "text": "Shows how bike rentals change with season, hour and temperature, and how casual riders differ from registered ones.",
    "points": [],
    "stack": [
      "Python",
      "Pandas",
      "Streamlit",
      "Seaborn",
      "Matplotlib"
    ],
    "ware": "Bicycle"
  },
  {
    "id": "seg",
    "title": "Image Segmentation App",
    "type": "Machine learning",
    "figure": "Silhouette scored",
    "img": "image-segmentation.jpeg",
    "repo": "https://github.com/risya22008/mini-proyek-datmin",
    "demo": "https://mini-proyek-datmin-6m3rbnvbrcut8prqmtgqmg.streamlit.app/",
    "text": "Splits uploaded images into regions with K-Means and scores each result with the Silhouette Score, so you can compare different numbers of clusters.",
    "points": [],
    "stack": [
      "Python",
      "Streamlit",
      "OpenCV",
      "scikit-learn",
      "Matplotlib"
    ],
    "ware": "Layered biscuits"
  },
  {
    "id": "color",
    "title": "Color Picker Generator",
    "type": "Machine learning",
    "figure": "8 colours",
    "img": "color-picker.jpeg",
    "repo": "https://github.com/risya22008/colorPicker",
    "demo": "https://colorpicker-risya.streamlit.app/",
    "text": "Extracts the eight dominant colours of any image with K-Means and returns them as a HEX and RGB palette.",
    "points": [],
    "stack": [
      "Python",
      "Streamlit",
      "OpenCV",
      "scikit-learn",
      "Matplotlib"
    ],
    "ware": "Crayons"
  }
];

/* Newest first, one calendar page each. */
export const ROLES = [
  {
    "id": "privy",
    "title": "Data Analyst Intern",
    "org": "PT Privy Identitas Digital",
    "logo": "privy.jpg",
    "big": "Nov",
    "year": "2026",
    "period": "Nov 2026 to present",
    "points": [
      "Designed the workflow and system architecture for automated data reconciliation, from request intake to evidence-backed reports.",
      "Built and tested automation that matches data, finds discrepancies and produces reconciliation reports in Excel.",
      "Handle client data requests, including usage and balance checks and transaction discrepancies.",
      "Built a service performance dashboard, validated it against source data, and processed data in a warehouse so it loads faster."
    ]
  },
  {
    "id": "ojk",
    "title": "DPPL Intern",
    "org": "Otoritas Jasa Keuangan (OJK)",
    "logo": "OJK.jpg",
    "big": "Mar",
    "year": "2026",
    "period": "Mar 2026",
    "points": [
      "Reconciled, cleansed and validated financial industry data used for sector monitoring.",
      "Produced market updates and sector reports on venture capital, financing and Islamic financing, feeding early warning indicators and policy support.",
      "Ran user acceptance testing on formats, mappings and business modules, and built dashboards for decision-making."
    ]
  },
  {
    "id": "telkom",
    "title": "Data Scientist Intern",
    "org": "Telkom Indonesia",
    "logo": "Telkom.jpg",
    "big": "Aug",
    "year": "2025",
    "period": "Aug to Nov 2025",
    "points": [
      "Built and evaluated predictive models to forecast user activity trends.",
      "Built and maintained dashboards that track active users and support user management.",
      "Migrated dashboards to a more secure and stable environment with better access control.",
      "Standardised application parameters, then ran QA on the finished features."
    ]
  },
  {
    "id": "bangkit",
    "title": "Machine Learning Cohort",
    "org": "Bangkit Academy, led by Google, Tokopedia, Gojek and Traveloka",
    "logo": "bangkit.jpeg",
    "big": "Sep",
    "year": "2024",
    "period": "Sep to Dec 2024",
    "cert": "1K-YZdBIMtq2GCwzBwUJE5VOrJfmJFG25",
    "points": [
      "Selected as 1 of 4,636 participants from over 45,000 applicants.",
      "Completed 19 courses, each with a mini project, from machine learning maths to TensorFlow.",
      "Built a generative AI capstone with a team spanning machine learning and cloud computing."
    ]
  },
  {
    "id": "if24",
    "title": "Human Resources Staff",
    "org": "Informatics Festival, Himatif FMIPA Unpad",
    "logo": "himatif.png",
    "big": "Jul",
    "year": "2024",
    "period": "Jul to Oct 2024",
    "cert": "1FS1hR8FZr44SJHPQFxyCgNApOC47kzxD",
    "points": [
      "Recruitment, onboarding, attendance and internal evaluation."
    ]
  },
  {
    "id": "fun",
    "title": "Head of Public Relations",
    "org": "Informatics Fun Day, Himatif FMIPA Unpad",
    "logo": "himatif.png",
    "big": "Oct",
    "year": "2023",
    "period": "Oct to Nov 2023",
    "cert": "1DnHTQ-KcDT-Tff0Cadjwjs0vu035jSaf",
    "points": [
      "Invitations, guest communication and promotion on social media."
    ]
  },
  {
    "id": "if23",
    "title": "Treasurer",
    "org": "Informatics Festival, Himatif FMIPA Unpad",
    "logo": "himatif.png",
    "big": "Aug",
    "year": "2023",
    "period": "Aug to Oct 2023",
    "cert": "1BABFvdJfckkG9qf0q2cOQn31XK32Re5Z",
    "points": [
      "Budgets, cash flow, disbursement and financial statements for the event."
    ]
  },
  {
    "id": "himatif",
    "title": "Financial Bureau Staff",
    "org": "Himatif FMIPA Unpad",
    "logo": "himatif.png",
    "big": "Jan",
    "year": "2023",
    "period": "Jan to Dec 2023",
    "cert": "1LlZ-zqWtr-qpRBkTUCCym0g2dv-TctiV",
    "points": [
      "Budgeting, transactions and monthly reports for two departments, with no discrepancies found in internal audits."
    ]
  },
  {
    "id": "unpad",
    "title": "Bachelor of Computer Science",
    "org": "Informatics Engineering, Universitas Padjadjaran",
    "logo": "unpad.png",
    "big": "Aug",
    "year": "2022",
    "period": "Aug 2022 to Aug 2026",
    "points": [
      "Graduated with a GPA of 3.74 out of 4.0.",
      "Coursework in algorithms, data structures, object-oriented and web programming, database systems, operating systems and software engineering."
    ]
  }
];

export const SKILLS = {
  "Languages": ["Python", "JavaScript", "TypeScript", "SQL"],
  "Machine learning": ["TensorFlow", "Keras", "PyTorch", "scikit-learn", "OpenCV", "TensorFlow Lite", "TensorFlow.js"],
  "Generative AI": ["LangChain", "ChromaDB", "Hugging Face", "OpenAI API", "Groq API"],
  "Data and dashboards": ["Pandas", "NumPy", "Streamlit", "Power BI", "Metabase", "Superset", "Seaborn", "Matplotlib", "Excel"],
  "Backend": ["Node.js", "Express.js", "NestJS", "FastAPI", "Flask", "REST APIs", "JWT", "Firebase Auth"],
  "Databases": ["Firestore", "Supabase", "MySQL", "SQL Server", "DBeaver"],
  "Frontend": ["React", "Next.js", "Vite", "Tailwind CSS"],
  "Semantic web": ["RDF/OWL", "SPARQL", "GraphDB"],
  "Cloud and tools": ["Google Cloud", "Docker", "Postman", "Git", "GitHub"]
};


const c = id => "https://coursera.org/share/" + id, d = id => "https://drive.google.com/file/d/" + id + "/view";
export const CERTS = {
    "Awards": [
      ["Gold medal, Mathematics, Pekan Raya Kompetisi Sains Nasional 2023", "./certificates/gold-medal-mathematics-prksn-2023.pdf"]],
    "Deep learning with TensorFlow": [
      ["DeepLearning.AI TensorFlow Developer", c("2b7421a3efa1a62b92f8101a1dfc973c")],
      ["Introduction to TensorFlow for AI, Machine Learning, and Deep Learning", c("6197b64804e8a65390fa4872dfe058f0")],
      ["Convolutional Neural Networks in TensorFlow", c("f19248f78ad5914c693577fc8ccce722")],
      ["Natural Language Processing in TensorFlow", c("59c2b24e4901e34b8bf4e04b22d95765")],
      ["Sequences, Time Series and Prediction", c("5709e6c774cb2f0d7b822a1068b25b59")],
      ["Custom Models, Layers, and Loss Functions", c("8043dcab77039ae37f0675cd5cf27b4d")],
      ["Custom and Distributed Training", c("ffe8557ad49e4cc82ef5be4f78a621e1")],
      ["Advanced Computer Vision with TensorFlow", c("2825028538077551ef4b9b47d939d5ed")],
      ["Build Basic Generative Adversarial Networks", c("db103fe453e9899e0fadae29118d7d9b")]],
    "Machine learning foundations": [
      ["Machine Learning", c("670d8481c4cf35e3b804572c4960aa4e")],
      ["Supervised Machine Learning: Regression and Classification", c("405505020913406597b713a494bf41ea")],
      ["Advanced Learning Algorithms", c("6e913737abc727e0c9409382950e2c38")],
      ["Unsupervised Learning, Recommenders, Reinforcement Learning", c("f4589c6374ad3cd26ca824ee5cfcc92f")],
      ["Structuring Machine Learning Projects", c("1731c83b9eedd3c3b9c5833169cf26e8")],
      ["Linear Algebra for Machine Learning and Data Science", c("1b5567909c520a22c59662c22bbd889e")]],
    "Deploying models": [
      ["End-to-End ML Engineering: Real-World Pipelines and Deployment", d("1pJEvInwpApoAvipJmNsmT5iz-xjbBYud")],
      ["Browser-based Models with TensorFlow.js", c("80673a90d891ce53f90d441e2aaadb15")],
      ["Device-based Models with TensorFlow Lite", c("d3e42462db94d2e687a4d1cbdde006ef")],
      ["Data Pipelines with TensorFlow Data Services", c("f2d4a84b80d7b7a62048792394760077")]],
    "Python, SQL and data": [
      ["Data Analysis with Python", d("11Mm71iacuEdLCHDuxXRASGO5z_DzlZLy")],
      ["Belajar Dasar Data Science", d("1Zm_ekQa6FfKeKvMZ93o61VEnbbmKNkD5")],
      ["Belajar Dasar Structured Query Language (SQL)", d("1FEN7_NiFzR5I3wN5UJTHtSQ5UxfuZfGm")],
      ["Crash Course on Python", c("d22f3a5bc19dc4471b2c843de1c0e3f0")],
      ["Using Python to Interact with the Operating System", c("34ddcf3856b6a3dbadfabec6fe7c8c4e")],
      ["Memulai Pemrograman dengan Python", d("1rzZehz63DVNw_6ksXdCAdDvvmv1F7rdY")]],
    "AI programmes": [
      ["Telkom Athon Batch #10 x Digistar: AI Engineering (Dec 2025 to Apr 2026)", "./certificates/telkom-athon-ai-engineering-2026.pdf"],
      ["Generative AI for Everyone", c("68379d276ea79d100756fb613cb519ff")],
      ["AI Training, Generation Girl", d("1V10Fivxmu_9JFM8DWrZ2TLq-xSuaDok3")],
      ["Beyond the Hype: Using AI the Right Way, Telkom AI Space x Generation Girl", d("14255OWt3w4D34ZmjZb3W2sB4TbxzOBqB")],
      ["Belajar Dasar AI", d("1PRuiC84-eOXudujx7urDxLkazsnTVpdo")]],
    "Networking": [
      ["CCNA: Introduction to Networks", d("1Hsn2YTZNKVuS_D5PEiFG4oOh0KGCrelE")],
      ["CCNA: Switching, Routing, and Wireless Essentials", d("1DXjAtBcyZHsrXZfdjvEBdXEl4OLG25oX")],
      ["CCNA: Enterprise Networking, Security, and Automation", d("1VCXaDhw8x5VguY0bhGod9erVyaYuAuTy")]]
  };
