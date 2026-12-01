// Career assessment dataset (domains and job roles). Converted from the supplied dataset.js.

export interface DomainInfo {
  salary_range: string;
  open_roles: string;
  growth_rank: string;
  hiring_timeline: string;
  description: string;
  why_it_matters: string;
  core_tech_stack: string[];
}

export interface RoleStep {
  title: string;
  description: string;
}

export interface JobRole {
  job_title: string;
  domain: string;
  core_competencies: RoleStep[];
  career_path: {
    current_role: RoleStep;
    next_milestone: RoleStep;
    ultimate_goal: RoleStep;
  };
}

export const actDomainDataset: Record<string, DomainInfo> = {
  "AI/ML": {
    "salary_range": "$90k\u2013$230k",
    "open_roles": "120k+",
    "growth_rank": "#1 Fastest Growing",
    "hiring_timeline": "4\u201312 weeks",
    "description": "AI/ML is the discipline of building systems that learn, reason, and act from data. It spans classical machine learning, deep learning, NLP, computer vision, generative AI, and the MLOps infrastructure needed to deploy and govern these systems at scale.",
    "why_it_matters": "The generative AI wave of 2023\u20132026 has made AI the single largest investment priority across every industry. From LLM-powered products to autonomous agents and responsible AI governance, companies are racing to hire talent that can build, evaluate, and scale intelligent systems.",
    "core_tech_stack": [
      "Python",
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "Hugging Face Transformers",
      "LangChain",
      "MLflow",
      "Kubeflow",
      "AWS SageMaker",
      "CUDA",
      "Vector Databases",
      "Jupyter"
    ]
  },
  "Data": {
    "salary_range": "$75k\u2013$185k",
    "open_roles": "145k+",
    "growth_rank": "#2 High Demand",
    "hiring_timeline": "3\u20138 weeks",
    "description": "The Data domain covers the full lifecycle of data \u2014 from ingestion and storage to transformation, modeling, analysis, and visualization. It includes data engineering, analytics, business intelligence, data science, database management, and data governance.",
    "why_it_matters": "Data is the fuel for AI, product decisions, and business strategy. As organizations mature their stacks with tools like Snowflake, dbt, and Databricks, they need professionals who can build reliable pipelines, architect warehouses, and extract actionable insight at scale.",
    "core_tech_stack": [
      "Python",
      "SQL",
      "Apache Spark",
      "Apache Kafka",
      "dbt",
      "Snowflake",
      "Databricks",
      "Airflow",
      "AWS Redshift",
      "Google BigQuery",
      "Tableau",
      "Power BI"
    ]
  },
  "Software Development": {
    "salary_range": "$60k\u2013$185k",
    "open_roles": "310k+",
    "growth_rank": "#3 Consistently High",
    "hiring_timeline": "3\u20137 weeks",
    "description": "Software Development is the discipline of designing, building, and maintaining applications and systems that power every digital product. It spans backend services, frontend interfaces, full stack, mobile apps, systems programming, QA, and software architecture.",
    "why_it_matters": "Every business \u2014 from fintech to healthcare to retail \u2014 is a software company now. With AI-assisted coding, cloud-native architectures, and microservices becoming standard, demand for skilled developers continues to outpace supply across all specializations and seniority levels.",
    "core_tech_stack": [
      "Python",
      "Java",
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js",
      "REST API",
      "Docker",
      "Git",
      "SQL",
      "Spring Boot",
      "CI/CD"
    ]
  },
  "Cloud": {
    "salary_range": "$125k\u2013$200k",
    "open_roles": "24k+",
    "growth_rank": "#2 Fast Growing",
    "hiring_timeline": "4\u20138 weeks",
    "description": "Cloud covers the design, deployment, and management of scalable infrastructure on AWS, Azure, and GCP. It includes cloud architecture, engineering, security, infrastructure as code, and the shift from on-premise systems to fully managed cloud-native environments.",
    "why_it_matters": "Global cloud spending surpassed $670B in 2024 and continues to grow. Enterprises migrating legacy infrastructure, startups building cloud-native from day one, and AI workloads requiring elastic compute have made cloud expertise one of the most mission-critical skills in tech.",
    "core_tech_stack": [
      "AWS",
      "Microsoft Azure",
      "Google Cloud Platform (GCP)",
      "Terraform",
      "Kubernetes",
      "Docker",
      "AWS IAM",
      "Ansible",
      "Helm",
      "CloudFormation",
      "Prometheus",
      "GitHub Actions"
    ]
  },
  "DevOps": {
    "salary_range": "$90k\u2013$175k",
    "open_roles": "65k+",
    "growth_rank": "#3 Strong Growth",
    "hiring_timeline": "3\u20137 weeks",
    "description": "DevOps bridges software development and IT operations through automation, CI/CD pipelines, infrastructure as code, and observability. It includes platform engineering, site reliability, release management, and the toolchains that keep modern software shipping continuously.",
    "why_it_matters": "With software release cycles shrinking from months to hours, DevOps is no longer optional \u2014 it is the engine of competitive advantage. Platform engineering and GitOps are emerging as the next evolution, creating strong demand for engineers who can build internal developer platforms from scratch.",
    "core_tech_stack": [
      "Docker",
      "Kubernetes",
      "Terraform",
      "Ansible",
      "Jenkins",
      "GitLab CI/CD",
      "GitHub Actions",
      "ArgoCD",
      "Prometheus",
      "Grafana",
      "Python",
      "Linux"
    ]
  },
  "Cybersecurity": {
    "salary_range": "$85k\u2013$185k",
    "open_roles": "120k+",
    "growth_rank": "#1 Critical Shortage",
    "hiring_timeline": "4\u20138 weeks",
    "description": "Cybersecurity is the practice of protecting systems, networks, and data from digital attacks, unauthorized access, and breaches. It spans threat detection, incident response, penetration testing, compliance, cloud security, application security, and enterprise security architecture.",
    "why_it_matters": "Global cybercrime costs are projected to hit $10.5 trillion annually by 2025. With ransomware, supply chain attacks, and AI-powered threats on the rise, every organization \u2014 from startups to governments \u2014 is aggressively hiring security talent, and the global skills gap remains over 3.5 million unfilled roles.",
    "core_tech_stack": [
      "Splunk SIEM",
      "CrowdStrike",
      "Palo Alto Networks",
      "Burp Suite",
      "Metasploit",
      "Nessus",
      "Nmap",
      "Python",
      "AWS IAM",
      "Zero Trust Architecture",
      "Microsoft Sentinel",
      "Wireshark"
    ]
  },
  "Networking": {
    "salary_range": "$55k\u2013$160k",
    "open_roles": "75k+",
    "growth_rank": "#4 Steady Demand",
    "hiring_timeline": "3\u20136 weeks",
    "description": "Networking covers the design, implementation, and management of the communication infrastructure that connects systems, users, and services. It includes LAN/WAN architecture, routing protocols, SD-WAN, network security, telecom, and NOC operations.",
    "why_it_matters": "With hybrid work, edge computing, and 5G rollout accelerating, network infrastructure has never been more complex or more critical. SD-WAN adoption, zero-trust networking, and cloud-hybrid environments are creating demand for network professionals who can operate across physical and cloud boundaries.",
    "core_tech_stack": [
      "Cisco IOS",
      "TCP/IP",
      "BGP",
      "OSPF",
      "SD-WAN",
      "VLANs",
      "VPN",
      "Firewall Configuration",
      "Wireshark",
      "Palo Alto Networks",
      "SolarWinds",
      "Ansible"
    ]
  },
  "IT Support": {
    "salary_range": "$38k\u2013$190k",
    "open_roles": "380k+",
    "growth_rank": "#5 Evergreen Demand",
    "hiring_timeline": "2\u20135 weeks",
    "description": "IT Support encompasses the people, processes, and systems that keep organizations' technology infrastructure running. It includes sysadmins, helpdesk, hardware engineers, IT managers, enterprise architects, storage, and specialists who manage everything from user devices to data centers.",
    "why_it_matters": "As organizations expand their digital footprint, internal IT operations have become a strategic function rather than a cost center. The push toward automation, hybrid cloud, zero-trust security, and AI-driven operations is transforming traditional IT support roles into high-skill infrastructure positions.",
    "core_tech_stack": [
      "Windows Server",
      "Linux",
      "Active Directory",
      "VMware vSphere",
      "PowerShell",
      "Bash",
      "ServiceNow",
      "ITIL",
      "Terraform",
      "Nagios",
      "Microsoft 365",
      "TCP/IP"
    ]
  },
  "Product": {
    "salary_range": "$85k\u2013$190k",
    "open_roles": "95k+",
    "growth_rank": "#2 Rising Fast",
    "hiring_timeline": "4\u20137 weeks",
    "description": "The Product domain connects business needs with technology delivery. It includes product management, business analysis, project management, and sales engineering \u2014 roles that define what gets built, why it matters, how it is prioritized, and how it reaches users.",
    "why_it_matters": "As companies invest heavily in AI features, digital transformation, and platform strategies, the need for professionals who can translate between stakeholders and engineering teams has surged. AI product management and AI business analysis are among the fastest-growing specializations of 2024\u20132026.",
    "core_tech_stack": [
      "JIRA",
      "Confluence",
      "Figma",
      "SQL",
      "Tableau",
      "Power BI",
      "Agile / Scrum",
      "Salesforce",
      "Postman",
      "Miro",
      "Python",
      "LangChain"
    ]
  },
  "Design": {
    "salary_range": "$85k\u2013$135k",
    "open_roles": "27k+",
    "growth_rank": "#4 Steady Growth",
    "hiring_timeline": "4\u20136 weeks",
    "description": "Design in the tech industry encompasses the craft of creating usable, accessible, and delightful digital experiences. It includes UX research, interaction design, UI design, information architecture, usability testing, and design systems that scale across products.",
    "why_it_matters": "As software products compete on experience rather than just features, design has become a core business differentiator. AI-augmented design tools, the demand for accessible and inclusive products, and the rise of voice and immersive interfaces are reshaping what it means to be a designer in 2025 and beyond.",
    "core_tech_stack": [
      "Figma",
      "Adobe XD",
      "Sketch",
      "Miro",
      "InVision",
      "Zeplin",
      "Hotjar",
      "Maze",
      "HTML5",
      "CSS3",
      "Accessibility Standards (WCAG)",
      "Storybook"
    ]
  }
};

export const actJobRoleDetail: JobRole[] = [
  {
    "job_title": "Backend Developer",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "Server-Side Architecture",
        "description": "Designing and building scalable, maintainable server-side systems and APIs."
      },
      {
        "title": "Database Engineering",
        "description": "Structuring, querying, and optimizing relational and non-relational databases."
      },
      {
        "title": "Distributed Systems",
        "description": "Building microservices and event-driven architectures that scale under load."
      },
      {
        "title": "API Design & Security",
        "description": "Crafting secure, well-structured APIs with robust authentication and error handling."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Backend Developer",
        "description": "Building and maintaining server-side logic, APIs, and database integrations."
      },
      "next_milestone": {
        "title": "Senior Backend Engineer",
        "description": "Leading system design decisions and mentoring junior developers on the team."
      },
      "ultimate_goal": {
        "title": "Principal Engineer / Backend Architect",
        "description": "Defining backend standards and owning platform-level architectural decisions."
      }
    }
  },
  {
    "job_title": "Blockchain Developer",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "Smart Contract Development",
        "description": "Writing, testing, and auditing decentralized contracts that execute trustlessly on-chain."
      },
      {
        "title": "Blockchain Protocol Knowledge",
        "description": "Understanding consensus mechanisms, distributed ledgers, and Layer 2 scaling approaches."
      },
      {
        "title": "Cryptographic Fundamentals",
        "description": "Applying encryption, hashing, and key management principles to secure blockchain systems."
      },
      {
        "title": "Decentralized App Integration",
        "description": "Connecting frontend interfaces and backend services to blockchain networks via Web3 libraries."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Blockchain Developer",
        "description": "Developing smart contracts and decentralized applications on public or private chains."
      },
      "next_milestone": {
        "title": "Senior Blockchain Engineer",
        "description": "Designing protocol-level solutions and leading DeFi or enterprise blockchain initiatives."
      },
      "ultimate_goal": {
        "title": "Blockchain Architect",
        "description": "Setting the technical vision for large-scale decentralized infrastructure and cross-chain protocols."
      }
    }
  },
  {
    "job_title": "Cloud Architect",
    "domain": "Cloud",
    "core_competencies": [
      {
        "title": "Multi-Cloud Strategy",
        "description": "Designing systems that leverage AWS, Azure, and GCP for resilience and cost efficiency."
      },
      {
        "title": "Infrastructure as Code",
        "description": "Provisioning and managing cloud resources through declarative, version-controlled configurations."
      },
      {
        "title": "Security & Compliance Design",
        "description": "Embedding identity, access controls, and compliance requirements into cloud architecture from day one."
      },
      {
        "title": "Scalability & Cost Optimization",
        "description": "Architecting auto-scaling, high-availability systems while minimizing cloud spend."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Cloud Architect",
        "description": "Designing enterprise-grade cloud infrastructure across major cloud platforms."
      },
      "next_milestone": {
        "title": "Principal Cloud Architect",
        "description": "Owning multi-cloud strategy and governance across business units and products."
      },
      "ultimate_goal": {
        "title": "VP of Cloud Infrastructure",
        "description": "Setting organizational cloud vision, vendor relationships, and FinOps strategy at executive level."
      }
    }
  },
  {
    "job_title": "Cloud Engineer",
    "domain": "Cloud",
    "core_competencies": [
      {
        "title": "Cloud Platform Operations",
        "description": "Deploying, configuring, and managing infrastructure on AWS, Azure, or GCP environments."
      },
      {
        "title": "Containerization & Orchestration",
        "description": "Running workloads reliably using container platforms and orchestration frameworks."
      },
      {
        "title": "Automation & Provisioning",
        "description": "Eliminating manual ops through infrastructure-as-code and configuration management pipelines."
      },
      {
        "title": "Monitoring & Reliability",
        "description": "Ensuring uptime and performance through proactive alerting, logging, and observability tooling."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Cloud Engineer",
        "description": "Building and maintaining cloud infrastructure with a focus on automation and reliability."
      },
      "next_milestone": {
        "title": "Senior Cloud Engineer",
        "description": "Leading cloud migration projects and establishing infrastructure best practices."
      },
      "ultimate_goal": {
        "title": "Cloud Architect",
        "description": "Designing full-scale, multi-cloud architectures aligned to business and compliance requirements."
      }
    }
  },
  {
    "job_title": "Computer and Information Research Scientist",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "Advanced Algorithm Design",
        "description": "Inventing and analyzing algorithms that push the boundaries of computational performance."
      },
      {
        "title": "Mathematical Modeling",
        "description": "Applying statistics, linear algebra, and probabilistic theory to real-world research problems."
      },
      {
        "title": "Machine Learning Research",
        "description": "Designing and evaluating novel ML models grounded in experimental methodology."
      },
      {
        "title": "Scientific Communication",
        "description": "Translating complex research findings into papers, presentations, and reproducible experiments."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Research Scientist",
        "description": "Conducting foundational research in machine learning, algorithms, or computational theory."
      },
      "next_milestone": {
        "title": "Senior Research Scientist",
        "description": "Leading independent research programs and publishing influential work in top-tier venues."
      },
      "ultimate_goal": {
        "title": "Principal Scientist / Research Director",
        "description": "Setting the research agenda for an organization and building world-class research teams."
      }
    }
  },
  {
    "job_title": "Computer Hardware Engineer",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Digital Circuit Design",
        "description": "Designing logic circuits and hardware components at the chip and board level."
      },
      {
        "title": "Embedded Systems Development",
        "description": "Programming microcontrollers and FPGAs for real-time, resource-constrained environments."
      },
      {
        "title": "Hardware Testing & Validation",
        "description": "Verifying hardware functionality through simulation, prototyping, and lab instrumentation."
      },
      {
        "title": "Computer Architecture",
        "description": "Understanding memory hierarchy, processor design, and system-level hardware integration."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Hardware Engineer",
        "description": "Designing and testing electronic circuits and embedded hardware systems."
      },
      "next_milestone": {
        "title": "Senior Hardware Engineer",
        "description": "Leading circuit design projects and defining hardware validation strategies."
      },
      "ultimate_goal": {
        "title": "Hardware Architect",
        "description": "Directing chip or system architecture decisions for next-generation computing platforms."
      }
    }
  },
  {
    "job_title": "Computer Network Architect",
    "domain": "Networking",
    "core_competencies": [
      {
        "title": "Network Design & Planning",
        "description": "Architecting enterprise-grade LAN, WAN, and hybrid network topologies."
      },
      {
        "title": "Routing & Switching Protocols",
        "description": "Configuring and optimizing BGP, OSPF, and advanced routing for complex environments."
      },
      {
        "title": "Network Security Architecture",
        "description": "Embedding zero-trust principles and segmentation into large-scale network designs."
      },
      {
        "title": "SD-WAN & Cloud Networking",
        "description": "Modernizing WAN infrastructure using software-defined and cloud-integrated approaches."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Network Architect",
        "description": "Designing and planning enterprise network infrastructure to meet availability requirements."
      },
      "next_milestone": {
        "title": "Principal Network Architect",
        "description": "Owning network strategy across geographies and driving automation adoption."
      },
      "ultimate_goal": {
        "title": "Director of Network Engineering",
        "description": "Setting the long-term infrastructure vision and leading a team of network architects."
      }
    }
  },
  {
    "job_title": "Computer Support Specialist",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Technical Troubleshooting",
        "description": "Diagnosing and resolving hardware, software, and connectivity issues for end users."
      },
      {
        "title": "User & Identity Management",
        "description": "Managing accounts, permissions, and access using directory services and identity platforms."
      },
      {
        "title": "IT Service Management",
        "description": "Handling incidents, service requests, and escalations within ITIL-based frameworks."
      },
      {
        "title": "Endpoint & Network Basics",
        "description": "Supporting desktops, laptops, and basic network connectivity in enterprise environments."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Support Specialist",
        "description": "Providing frontline technical support for hardware, software, and network issues."
      },
      "next_milestone": {
        "title": "IT Administrator",
        "description": "Managing systems, user accounts, and infrastructure at an organizational level."
      },
      "ultimate_goal": {
        "title": "IT Manager",
        "description": "Overseeing IT operations, vendor relationships, and service delivery strategy."
      }
    }
  },
  {
    "job_title": "Cybersecurity Analyst",
    "domain": "Cybersecurity",
    "core_competencies": [
      {
        "title": "Threat Detection & Monitoring",
        "description": "Identifying and analyzing suspicious activity across networks and endpoints in real time."
      },
      {
        "title": "Incident Response",
        "description": "Containing, investigating, and recovering from security incidents in a structured manner."
      },
      {
        "title": "Vulnerability Management",
        "description": "Continuously assessing systems for weaknesses and prioritizing remediation efforts."
      },
      {
        "title": "Compliance & Risk Frameworks",
        "description": "Aligning security practices to industry standards such as SOC 2, NIST, and ISO 27001."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Cybersecurity Analyst",
        "description": "Monitoring security events and responding to threats across the organization."
      },
      "next_milestone": {
        "title": "Senior Security Analyst",
        "description": "Leading incident response efforts and mentoring junior analysts in the SOC."
      },
      "ultimate_goal": {
        "title": "Security Engineer / Architect",
        "description": "Designing enterprise-wide security architectures and driving proactive defense strategies."
      }
    }
  },
  {
    "job_title": "Data Analyst",
    "domain": "Data",
    "core_competencies": [
      {
        "title": "Data Querying & Manipulation",
        "description": "Extracting, cleaning, and transforming data from multiple sources to answer business questions."
      },
      {
        "title": "Data Visualization",
        "description": "Building dashboards and visual narratives that communicate insights to non-technical stakeholders."
      },
      {
        "title": "Statistical Analysis",
        "description": "Applying descriptive and inferential statistics to interpret trends and validate findings."
      },
      {
        "title": "Business Intelligence Reporting",
        "description": "Designing KPI frameworks and recurring reports that support data-driven decisions."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Data Analyst",
        "description": "Analyzing structured data to surface trends and business insights."
      },
      "next_milestone": {
        "title": "Senior Data Analyst",
        "description": "Owning analytical workstreams and influencing product or business strategy directly."
      },
      "ultimate_goal": {
        "title": "Analytics Manager / BI Lead",
        "description": "Managing a team of analysts and defining the analytics strategy for the organization."
      }
    }
  },
  {
    "job_title": "Data Engineer",
    "domain": "Data",
    "core_competencies": [
      {
        "title": "Data Pipeline Engineering",
        "description": "Designing and maintaining robust ETL and ELT pipelines that move data reliably at scale."
      },
      {
        "title": "Data Warehousing & Modeling",
        "description": "Structuring data warehouses and lakes to serve analytics and machine learning workloads."
      },
      {
        "title": "Streaming & Batch Processing",
        "description": "Processing real-time and batch data streams using distributed compute frameworks."
      },
      {
        "title": "Data Quality & Governance",
        "description": "Ensuring data accuracy, freshness, and lineage across the full pipeline lifecycle."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Data Engineer",
        "description": "Building pipelines and infrastructure that power data analytics and AI products."
      },
      "next_milestone": {
        "title": "Senior Data Engineer",
        "description": "Designing scalable data platform architecture and mentoring the engineering team."
      },
      "ultimate_goal": {
        "title": "Data Architect / Platform Lead",
        "description": "Defining the enterprise data architecture and data strategy across the organization."
      }
    }
  },
  {
    "job_title": "Data Scientist",
    "domain": "Data",
    "core_competencies": [
      {
        "title": "Predictive Modeling",
        "description": "Building and evaluating machine learning models that forecast outcomes and drive decisions."
      },
      {
        "title": "Statistical Experimentation",
        "description": "Designing A/B tests and experiments to validate hypotheses with rigorous methodology."
      },
      {
        "title": "Feature Engineering",
        "description": "Transforming raw data into meaningful inputs that improve model performance."
      },
      {
        "title": "Business Problem Framing",
        "description": "Translating ambiguous business questions into well-scoped data science problems."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Data Scientist",
        "description": "Developing models and insights that directly inform product and business decisions."
      },
      "next_milestone": {
        "title": "Senior Data Scientist",
        "description": "Leading end-to-end data science projects with significant business impact."
      },
      "ultimate_goal": {
        "title": "Head of Data Science",
        "description": "Setting the analytical and ML research direction for the organization."
      }
    }
  },
  {
    "job_title": "Database Administrator (DBA)",
    "domain": "Data",
    "core_competencies": [
      {
        "title": "Database Performance Tuning",
        "description": "Optimizing queries, indexes, and schemas to ensure fast and efficient data retrieval."
      },
      {
        "title": "Backup & Recovery Management",
        "description": "Implementing and testing strategies to protect data against loss or corruption."
      },
      {
        "title": "High Availability & Replication",
        "description": "Configuring database clusters and failover systems to maintain uptime."
      },
      {
        "title": "Security & Access Control",
        "description": "Managing user privileges and auditing database access to enforce data security policies."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Database Administrator",
        "description": "Managing and maintaining relational databases for production systems."
      },
      "next_milestone": {
        "title": "Senior DBA",
        "description": "Architecting high-availability database solutions and leading migrations."
      },
      "ultimate_goal": {
        "title": "Database Architect / Data Platform Lead",
        "description": "Designing enterprise-wide database strategy and evaluating emerging data technologies."
      }
    }
  },
  {
    "job_title": "DevOps Engineer",
    "domain": "DevOps",
    "core_competencies": [
      {
        "title": "CI/CD Pipeline Automation",
        "description": "Building and maintaining automated pipelines that ship code safely and continuously."
      },
      {
        "title": "Infrastructure as Code",
        "description": "Managing cloud and on-prem infrastructure through version-controlled automation."
      },
      {
        "title": "Container Orchestration",
        "description": "Deploying and managing containerized workloads across distributed environments."
      },
      {
        "title": "Observability & Incident Management",
        "description": "Implementing monitoring, logging, and alerting to maintain system reliability."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "DevOps Engineer",
        "description": "Automating infrastructure and delivery pipelines to accelerate software releases."
      },
      "next_milestone": {
        "title": "Senior DevOps Engineer",
        "description": "Designing platform-level tooling and driving DevOps culture across engineering teams."
      },
      "ultimate_goal": {
        "title": "Platform Engineer / DevOps Architect",
        "description": "Building internal developer platforms and defining the engineering productivity strategy."
      }
    }
  },
  {
    "job_title": "Front-End Developer",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "UI Component Architecture",
        "description": "Building reusable, performant UI components using modern JavaScript frameworks."
      },
      {
        "title": "Responsive & Accessible Design",
        "description": "Crafting interfaces that work across devices and meet accessibility standards."
      },
      {
        "title": "State Management",
        "description": "Managing complex application state predictably across large frontend codebases."
      },
      {
        "title": "Web Performance Optimization",
        "description": "Improving load times and rendering performance to deliver fast user experiences."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Front-End Developer",
        "description": "Building user interfaces and client-side application logic."
      },
      "next_milestone": {
        "title": "Senior Front-End Engineer",
        "description": "Leading frontend architecture decisions and improving developer experience."
      },
      "ultimate_goal": {
        "title": "Frontend Architect / Engineering Lead",
        "description": "Owning the frontend platform strategy and mentoring a team of engineers."
      }
    }
  },
  {
    "job_title": "Full Stack Developer",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "End-to-End Application Development",
        "description": "Building complete features spanning both client-side interfaces and server-side logic."
      },
      {
        "title": "API Design & Integration",
        "description": "Designing and consuming REST APIs that connect frontend and backend systems."
      },
      {
        "title": "Database Design",
        "description": "Modeling and querying databases to store and retrieve application data efficiently."
      },
      {
        "title": "Deployment & DevOps Fundamentals",
        "description": "Containerizing applications and deploying them through automated delivery pipelines."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Full Stack Developer",
        "description": "Developing features across the entire application from database to UI."
      },
      "next_milestone": {
        "title": "Senior Full Stack Engineer",
        "description": "Leading feature delivery and making architectural decisions across the stack."
      },
      "ultimate_goal": {
        "title": "Technical Lead / Solutions Architect",
        "description": "Guiding technical strategy and system design for entire product lines."
      }
    }
  },
  {
    "job_title": "Information Security Analyst",
    "domain": "Cybersecurity",
    "core_competencies": [
      {
        "title": "Risk Assessment & Management",
        "description": "Identifying, evaluating, and prioritizing security risks across the organization."
      },
      {
        "title": "Security Compliance",
        "description": "Ensuring systems and processes align to frameworks like ISO 27001, NIST, and GDPR."
      },
      {
        "title": "Endpoint & Network Defense",
        "description": "Protecting organizational assets through firewall management and endpoint security controls."
      },
      {
        "title": "Incident Investigation",
        "description": "Analyzing security events to determine root cause and prevent future occurrences."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Information Security Analyst",
        "description": "Protecting organizational data through monitoring, analysis, and compliance activities."
      },
      "next_milestone": {
        "title": "Senior Security Analyst",
        "description": "Leading security assessments and driving risk reduction programs."
      },
      "ultimate_goal": {
        "title": "CISO / Security Director",
        "description": "Owning the enterprise security strategy and communicating risk posture to leadership."
      }
    }
  },
  {
    "job_title": "Information Technology Manager",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "IT Governance & Strategy",
        "description": "Aligning IT operations with business objectives through structured governance frameworks."
      },
      {
        "title": "Vendor & Budget Management",
        "description": "Negotiating contracts and managing IT spend to maximize value and minimize risk."
      },
      {
        "title": "Team Leadership",
        "description": "Building, mentoring, and managing IT teams to deliver reliable services."
      },
      {
        "title": "Change & Risk Management",
        "description": "Overseeing technology changes and managing operational risk across IT functions."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "IT Manager",
        "description": "Managing IT teams, budgets, and service delivery for the organization."
      },
      "next_milestone": {
        "title": "Senior IT Manager / Director",
        "description": "Overseeing multiple IT functions and driving digital transformation initiatives."
      },
      "ultimate_goal": {
        "title": "CIO / VP of IT",
        "description": "Setting the enterprise IT vision and leading technology strategy at the executive level."
      }
    }
  },
  {
    "job_title": "IT Business Analyst",
    "domain": "Product",
    "core_competencies": [
      {
        "title": "Requirements Engineering",
        "description": "Eliciting, documenting, and validating business and technical requirements from stakeholders."
      },
      {
        "title": "Process Mapping & Analysis",
        "description": "Modeling current and future-state business processes to identify improvement opportunities."
      },
      {
        "title": "Data-Driven Decision Making",
        "description": "Using data and reporting tools to support business cases and stakeholder decisions."
      },
      {
        "title": "Stakeholder Facilitation",
        "description": "Bridging communication between business teams and technical delivery teams."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "IT Business Analyst",
        "description": "Gathering requirements and facilitating solutions between business and IT."
      },
      "next_milestone": {
        "title": "Senior Business Analyst",
        "description": "Leading complex analysis engagements and defining solution architectures."
      },
      "ultimate_goal": {
        "title": "Product Manager / BA Lead",
        "description": "Owning the product vision and managing a team of analysts across programs."
      }
    }
  },
  {
    "job_title": "IT Director",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Enterprise IT Leadership",
        "description": "Setting the strategic direction for IT across the organization at a senior level."
      },
      {
        "title": "IT Governance & Compliance",
        "description": "Establishing governance frameworks such as COBIT and ITIL to ensure accountability."
      },
      {
        "title": "Technology Portfolio Management",
        "description": "Overseeing investments across IT systems, infrastructure, and digital initiatives."
      },
      {
        "title": "Organizational Risk Management",
        "description": "Identifying and mitigating technology risks that could impact business operations."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "IT Director",
        "description": "Leading IT strategy, governance, and operations across the enterprise."
      },
      "next_milestone": {
        "title": "VP of Information Technology",
        "description": "Driving digital transformation and managing executive-level technology programs."
      },
      "ultimate_goal": {
        "title": "Chief Information Officer (CIO)",
        "description": "Owning the full technology vision and representing IT at the board level."
      }
    }
  },
  {
    "job_title": "IT Security Specialist",
    "domain": "Cybersecurity",
    "core_competencies": [
      {
        "title": "Penetration Testing",
        "description": "Simulating attacks on systems to uncover vulnerabilities before adversaries do."
      },
      {
        "title": "Network & Endpoint Security",
        "description": "Hardening perimeter defenses and protecting endpoints from unauthorized access."
      },
      {
        "title": "Cryptography & Identity Controls",
        "description": "Applying encryption, PKI, and IAM principles to secure sensitive systems."
      },
      {
        "title": "Security Operations",
        "description": "Running SIEM platforms and coordinating threat response within a security operations function."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "IT Security Specialist",
        "description": "Protecting organizational systems through offensive and defensive security practices."
      },
      "next_milestone": {
        "title": "Senior Security Engineer",
        "description": "Designing security controls and leading penetration testing engagements."
      },
      "ultimate_goal": {
        "title": "Security Architect",
        "description": "Defining zero-trust security architecture and enterprise-wide security standards."
      }
    }
  },
  {
    "job_title": "IT Support Specialist",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Hardware & Software Support",
        "description": "Resolving end-user hardware and software issues in a timely, professional manner."
      },
      {
        "title": "Network Connectivity Basics",
        "description": "Diagnosing and restoring basic network and connectivity issues for users."
      },
      {
        "title": "Identity & Access Management",
        "description": "Managing accounts and permissions through directory services and ticketing workflows."
      },
      {
        "title": "Service Desk Operations",
        "description": "Handling incidents and service requests within an ITIL-aligned support model."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "IT Support Specialist",
        "description": "Providing technical support across hardware, software, and user access issues."
      },
      "next_milestone": {
        "title": "Systems Administrator",
        "description": "Managing servers, networks, and infrastructure for business continuity."
      },
      "ultimate_goal": {
        "title": "IT Manager",
        "description": "Overseeing support teams and aligning IT service delivery with business needs."
      }
    }
  },
  {
    "job_title": "Java Developer",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "Enterprise Java Development",
        "description": "Building robust backend services using Java frameworks and object-oriented design patterns."
      },
      {
        "title": "Microservices Architecture",
        "description": "Designing loosely coupled services that communicate via APIs and messaging systems."
      },
      {
        "title": "Database Integration",
        "description": "Connecting applications to relational databases using ORM frameworks and query optimization."
      },
      {
        "title": "Testing & Code Quality",
        "description": "Writing unit and integration tests to ensure reliable, maintainable Java codebases."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Java Developer",
        "description": "Building backend enterprise applications and REST services using Java."
      },
      "next_milestone": {
        "title": "Senior Java Engineer",
        "description": "Leading microservices design and contributing to architectural decisions."
      },
      "ultimate_goal": {
        "title": "Java Architect / Technical Lead",
        "description": "Defining Java platform standards and guiding large development teams."
      }
    }
  },
  {
    "job_title": "Machine Learning Engineer",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "Machine Learning Fundamentals",
        "description": "Deep understanding of neural architectures, backpropagation, and optimization techniques."
      },
      {
        "title": "Python & Frameworks",
        "description": "Expertise in building and training models using leading ML frameworks at scale."
      },
      {
        "title": "Data Pipelines",
        "description": "Architecting scalable data flows and managing large-scale feature stores for model training."
      },
      {
        "title": "Model Deployment",
        "description": "Operationalizing ML models through CI/CD pipelines and production-grade serving infrastructure."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "ML Engineer",
        "description": "Foundation level in model training, feature engineering, and data orchestration."
      },
      "next_milestone": {
        "title": "Senior ML Engineer",
        "description": "Focus on system architecture and cross-functional leadership."
      },
      "ultimate_goal": {
        "title": "ML Lead / AI Architect",
        "description": "Strategic oversight of organizational intelligence infrastructure."
      }
    }
  },
  {
    "job_title": "Mobile App Developer",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "Native & Cross-Platform Development",
        "description": "Building mobile applications for iOS and Android using native or cross-platform frameworks."
      },
      {
        "title": "Mobile UX Implementation",
        "description": "Translating design specs into smooth, responsive mobile user experiences."
      },
      {
        "title": "API & Backend Integration",
        "description": "Connecting mobile apps to backend services, authentication, and real-time data sources."
      },
      {
        "title": "App Performance & Testing",
        "description": "Profiling, debugging, and testing mobile apps for speed, stability, and reliability."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Mobile Developer",
        "description": "Building and shipping mobile applications on iOS and Android platforms."
      },
      "next_milestone": {
        "title": "Senior Mobile Engineer",
        "description": "Leading mobile architecture and setting cross-platform development standards."
      },
      "ultimate_goal": {
        "title": "Mobile Architect / Engineering Lead",
        "description": "Owning the mobile platform strategy and building high-performance engineering teams."
      }
    }
  },
  {
    "job_title": "Network Administrator",
    "domain": "Networking",
    "core_competencies": [
      {
        "title": "Network Configuration & Management",
        "description": "Configuring switches, routers, and firewalls to support reliable enterprise connectivity."
      },
      {
        "title": "DNS, DHCP & Directory Services",
        "description": "Managing core network services that underpin user access and device connectivity."
      },
      {
        "title": "Network Monitoring & Troubleshooting",
        "description": "Proactively identifying and resolving network performance and availability issues."
      },
      {
        "title": "Security & Access Policies",
        "description": "Enforcing VPN, firewall, and VLAN policies to protect the network perimeter."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Network Administrator",
        "description": "Managing day-to-day network operations and infrastructure for the organization."
      },
      "next_milestone": {
        "title": "Senior Network Engineer",
        "description": "Designing network upgrades and leading network security initiatives."
      },
      "ultimate_goal": {
        "title": "Network Architect",
        "description": "Architecting enterprise network infrastructure and defining long-term connectivity strategy."
      }
    }
  },
  {
    "job_title": "Network Engineer",
    "domain": "Networking",
    "core_competencies": [
      {
        "title": "Routing & Switching",
        "description": "Designing and configuring complex routing protocols across enterprise and WAN environments."
      },
      {
        "title": "Network Security Implementation",
        "description": "Deploying firewalls, VPNs, and segmentation policies to protect network infrastructure."
      },
      {
        "title": "Traffic Engineering & QoS",
        "description": "Optimizing network traffic flow to ensure performance for critical business applications."
      },
      {
        "title": "Network Automation",
        "description": "Reducing manual configuration through scripting and infrastructure automation tools."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Network Engineer",
        "description": "Implementing and managing enterprise routing, switching, and security infrastructure."
      },
      "next_milestone": {
        "title": "Senior Network Engineer",
        "description": "Leading network redesign projects and introducing automation practices."
      },
      "ultimate_goal": {
        "title": "Network Architect",
        "description": "Designing scalable network infrastructure strategy aligned to business growth."
      }
    }
  },
  {
    "job_title": "Network Security Engineer",
    "domain": "Cybersecurity",
    "core_competencies": [
      {
        "title": "Perimeter Defense Design",
        "description": "Architecting firewall, IDS/IPS, and VPN systems to protect network boundaries."
      },
      {
        "title": "Zero Trust Networking",
        "description": "Implementing micro-segmentation and identity-based access controls at the network layer."
      },
      {
        "title": "Threat Detection & Response",
        "description": "Monitoring network traffic for anomalies and responding rapidly to active threats."
      },
      {
        "title": "PKI & Cryptography",
        "description": "Managing certificates and encryption protocols that secure data in transit."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Network Security Engineer",
        "description": "Securing network infrastructure through perimeter controls and threat monitoring."
      },
      "next_milestone": {
        "title": "Senior Network Security Engineer",
        "description": "Leading zero-trust implementations and network security architecture reviews."
      },
      "ultimate_goal": {
        "title": "Security Architect",
        "description": "Designing enterprise-wide security architecture spanning network, cloud, and endpoints."
      }
    }
  },
  {
    "job_title": "Python Developer",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "Python Web Development",
        "description": "Building web applications and REST APIs using Python frameworks and best practices."
      },
      {
        "title": "Asynchronous Programming",
        "description": "Designing non-blocking services that handle high concurrency efficiently."
      },
      {
        "title": "Database Interaction",
        "description": "Integrating Python applications with relational and NoSQL databases at scale."
      },
      {
        "title": "Testing & Code Quality",
        "description": "Maintaining code reliability through unit tests, linting, and test-driven development."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Python Developer",
        "description": "Building backend services, scripts, and APIs using Python."
      },
      "next_milestone": {
        "title": "Senior Python Engineer",
        "description": "Designing Python service architectures and driving team coding standards."
      },
      "ultimate_goal": {
        "title": "Backend Architect / Tech Lead",
        "description": "Setting technical direction for Python-based platforms across the engineering organization."
      }
    }
  },
  {
    "job_title": "QA Engineer",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "Test Automation",
        "description": "Building automated test suites that provide fast, reliable coverage across the application."
      },
      {
        "title": "API & Integration Testing",
        "description": "Validating backend service behavior and data contracts through API-level testing."
      },
      {
        "title": "Test Strategy & Planning",
        "description": "Designing comprehensive test plans that balance coverage, speed, and risk."
      },
      {
        "title": "CI/CD Quality Gates",
        "description": "Integrating automated tests into delivery pipelines to prevent regressions from reaching production."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "QA Engineer",
        "description": "Designing and executing tests to ensure software quality and reliability."
      },
      "next_milestone": {
        "title": "Senior QA Engineer / SDET",
        "description": "Building advanced automation frameworks and embedding quality into delivery pipelines."
      },
      "ultimate_goal": {
        "title": "QA Architect / Head of Quality",
        "description": "Defining the quality strategy and automation standards across the engineering organization."
      }
    }
  },
  {
    "job_title": "Site Reliability Engineer (SRE)",
    "domain": "DevOps",
    "core_competencies": [
      {
        "title": "Reliability Engineering",
        "description": "Defining SLOs and SLIs and engineering systems to meet uptime and performance targets."
      },
      {
        "title": "Observability & Monitoring",
        "description": "Building end-to-end observability stacks that surface issues before users are impacted."
      },
      {
        "title": "Incident Management",
        "description": "Leading blameless post-mortems and driving systemic improvements after outages."
      },
      {
        "title": "Chaos Engineering",
        "description": "Proactively testing failure scenarios to validate and improve system resilience."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Site Reliability Engineer",
        "description": "Maintaining system reliability and automating toil across production services."
      },
      "next_milestone": {
        "title": "Senior SRE",
        "description": "Leading reliability programs and defining SLO frameworks across product teams."
      },
      "ultimate_goal": {
        "title": "SRE Director / Platform Lead",
        "description": "Setting organizational reliability standards and leading a global SRE function."
      }
    }
  },
  {
    "job_title": "Software Engineer",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "System Design",
        "description": "Designing scalable, maintainable software systems that solve complex engineering problems."
      },
      {
        "title": "Data Structures & Algorithms",
        "description": "Applying algorithmic thinking to write efficient, optimized code."
      },
      {
        "title": "Object-Oriented Programming",
        "description": "Building modular software using design patterns and clean code principles."
      },
      {
        "title": "Collaborative Engineering",
        "description": "Working across teams using version control, code review, and agile practices."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Software Engineer",
        "description": "Writing production code and contributing to feature development across the stack."
      },
      "next_milestone": {
        "title": "Senior Software Engineer",
        "description": "Leading design decisions and mentoring engineers on complex software problems."
      },
      "ultimate_goal": {
        "title": "Principal Engineer / Staff Engineer",
        "description": "Setting technical standards and driving architectural decisions across the organization."
      }
    }
  },
  {
    "job_title": "System Analyst",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Systems Requirements Analysis",
        "description": "Gathering and translating business needs into functional system specifications."
      },
      {
        "title": "Business Process Modeling",
        "description": "Mapping current processes and designing improved workflows for efficiency."
      },
      {
        "title": "Systems Integration",
        "description": "Ensuring disparate systems communicate effectively through well-designed integrations."
      },
      {
        "title": "Stakeholder Communication",
        "description": "Facilitating alignment between technical teams and business units throughout system changes."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "System Analyst",
        "description": "Analyzing business requirements and translating them into technical system solutions."
      },
      "next_milestone": {
        "title": "Senior Systems Analyst",
        "description": "Leading system design efforts and managing stakeholder relationships independently."
      },
      "ultimate_goal": {
        "title": "Enterprise Architect / Solutions Architect",
        "description": "Designing integrated system architectures aligned to organizational strategy."
      }
    }
  },
  {
    "job_title": "Systems Administrator",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Server & OS Management",
        "description": "Administering Linux and Windows servers to ensure availability and performance."
      },
      {
        "title": "Virtualization & Storage",
        "description": "Managing virtual environments and storage infrastructure for enterprise workloads."
      },
      {
        "title": "Automation & Scripting",
        "description": "Reducing manual administration through shell scripting and configuration management tools."
      },
      {
        "title": "Backup & Disaster Recovery",
        "description": "Implementing recovery strategies that protect critical systems and minimize downtime."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Systems Administrator",
        "description": "Maintaining server infrastructure and ensuring system uptime across the organization."
      },
      "next_milestone": {
        "title": "Senior Sysadmin / Infrastructure Engineer",
        "description": "Designing and automating infrastructure at scale using modern tools."
      },
      "ultimate_goal": {
        "title": "Infrastructure Architect",
        "description": "Defining the enterprise infrastructure strategy including cloud-hybrid and automation roadmaps."
      }
    }
  },
  {
    "job_title": "Systems Engineer",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Infrastructure Engineering",
        "description": "Designing and deploying complex server and network infrastructure for enterprise environments."
      },
      {
        "title": "Cloud & Hybrid Operations",
        "description": "Managing workloads across on-premises and cloud environments with consistency."
      },
      {
        "title": "Configuration Management",
        "description": "Maintaining consistent system configurations across fleets using automation tools."
      },
      {
        "title": "Performance & Capacity Planning",
        "description": "Monitoring and forecasting infrastructure needs to support business growth."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Systems Engineer",
        "description": "Building and managing enterprise infrastructure for reliability and performance."
      },
      "next_milestone": {
        "title": "Senior Systems Engineer",
        "description": "Leading infrastructure projects and driving automation and DevOps adoption."
      },
      "ultimate_goal": {
        "title": "Infrastructure Architect",
        "description": "Defining infrastructure strategy and owning architectural standards across the organization."
      }
    }
  },
  {
    "job_title": "Technical Sales Engineer",
    "domain": "Product",
    "core_competencies": [
      {
        "title": "Solution Architecture",
        "description": "Designing technical solutions that map customer requirements to product capabilities."
      },
      {
        "title": "Client Engagement & Discovery",
        "description": "Running discovery sessions to uncover technical pain points and business needs."
      },
      {
        "title": "Proof of Concept Delivery",
        "description": "Building and presenting technical demonstrations that validate solution fit."
      },
      {
        "title": "Technical Communication",
        "description": "Translating complex technical concepts for executive and non-technical audiences."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Sales Engineer",
        "description": "Supporting the sales process with technical expertise and solution demonstrations."
      },
      "next_milestone": {
        "title": "Senior Sales Engineer",
        "description": "Leading strategic deals and mentoring junior sales engineers on complex accounts."
      },
      "ultimate_goal": {
        "title": "Principal SE / Head of Solutions Engineering",
        "description": "Building and leading the solutions engineering function across product lines."
      }
    }
  },
  {
    "job_title": "UX Designer",
    "domain": "Design",
    "core_competencies": [
      {
        "title": "User Research & Insight",
        "description": "Conducting qualitative and quantitative research to understand user needs and behaviors."
      },
      {
        "title": "Interaction Design",
        "description": "Designing intuitive flows, wireframes, and prototypes that guide users toward their goals."
      },
      {
        "title": "Usability Testing",
        "description": "Validating designs with real users to surface friction and inform iterative improvements."
      },
      {
        "title": "Design Systems",
        "description": "Building scalable component libraries that ensure consistency across product experiences."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "UX Designer",
        "description": "Researching user needs and translating them into intuitive product designs."
      },
      "next_milestone": {
        "title": "Senior UX Designer",
        "description": "Leading end-to-end design for major product areas and setting design standards."
      },
      "ultimate_goal": {
        "title": "Head of UX / Design Director",
        "description": "Owning the design vision and building a high-performing design team."
      }
    }
  },
  {
    "job_title": "Web Developer",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "Web Application Development",
        "description": "Building dynamic, responsive websites using modern frontend and backend technologies."
      },
      {
        "title": "SEO & Web Performance",
        "description": "Optimizing sites for speed, discoverability, and core web vitals."
      },
      {
        "title": "API Consumption & Integration",
        "description": "Connecting web applications to third-party services and internal APIs."
      },
      {
        "title": "Content Management & Deployment",
        "description": "Managing CMS platforms and deploying web applications to production environments."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Web Developer",
        "description": "Building and maintaining websites and web applications."
      },
      "next_milestone": {
        "title": "Senior Web Developer",
        "description": "Leading web development projects and defining frontend standards."
      },
      "ultimate_goal": {
        "title": "Full Stack Architect / Lead Engineer",
        "description": "Designing web platform architecture and mentoring development teams."
      }
    }
  },
  {
    "job_title": "Penetration Tester",
    "domain": "Cybersecurity",
    "core_competencies": [
      {
        "title": "Offensive Security Techniques",
        "description": "Executing controlled attacks using real-world adversarial tactics to test defenses."
      },
      {
        "title": "Vulnerability Research",
        "description": "Identifying and analyzing software and configuration weaknesses across target systems."
      },
      {
        "title": "Network & Web App Exploitation",
        "description": "Testing network infrastructure and web applications for exploitable security flaws."
      },
      {
        "title": "Reporting & Remediation Guidance",
        "description": "Documenting findings clearly and providing actionable remediation recommendations."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Penetration Tester",
        "description": "Conducting ethical hacking engagements to uncover vulnerabilities before attackers do."
      },
      "next_milestone": {
        "title": "Senior Pentester / Red Team Lead",
        "description": "Leading red team operations and developing custom exploitation tooling."
      },
      "ultimate_goal": {
        "title": "Offensive Security Director",
        "description": "Building and managing red team programs to continuously challenge organizational defenses."
      }
    }
  },
  {
    "job_title": "Security Architect",
    "domain": "Cybersecurity",
    "core_competencies": [
      {
        "title": "Enterprise Security Architecture",
        "description": "Designing security frameworks that protect complex, multi-domain organizational environments."
      },
      {
        "title": "Zero Trust Design",
        "description": "Implementing identity-centric, least-privilege access models across systems and networks."
      },
      {
        "title": "Cryptography & PKI",
        "description": "Applying encryption standards and certificate management to protect data and communications."
      },
      {
        "title": "Risk & Compliance Strategy",
        "description": "Aligning security architecture to regulatory requirements and organizational risk tolerance."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Security Architect",
        "description": "Designing enterprise-wide security architectures and establishing security standards."
      },
      "next_milestone": {
        "title": "Principal Security Architect",
        "description": "Defining security strategy across business units and emerging technology domains."
      },
      "ultimate_goal": {
        "title": "CISO",
        "description": "Owning the full organizational security posture and risk management at board level."
      }
    }
  },
  {
    "job_title": "Technical Support Specialist",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Advanced Troubleshooting",
        "description": "Diagnosing and resolving complex technical issues across hardware, software, and networks."
      },
      {
        "title": "Customer Communication",
        "description": "Explaining technical solutions clearly and empathetically to non-technical users."
      },
      {
        "title": "System Administration Basics",
        "description": "Supporting users with account management, access, and OS-level configurations."
      },
      {
        "title": "Escalation & Incident Management",
        "description": "Managing incident escalations within SLA targets using structured ticketing workflows."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Technical Support Specialist",
        "description": "Resolving complex technical issues for end users and business systems."
      },
      "next_milestone": {
        "title": "Systems Administrator",
        "description": "Taking ownership of server, network, and user administration responsibilities."
      },
      "ultimate_goal": {
        "title": "IT Operations Manager",
        "description": "Managing the technical support function and improving service delivery operations."
      }
    }
  },
  {
    "job_title": "Help Desk Technician",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "First-Line Technical Support",
        "description": "Providing rapid first-contact resolution for common hardware and software issues."
      },
      {
        "title": "Ticketing & SLA Adherence",
        "description": "Logging, tracking, and resolving tickets within defined service level agreements."
      },
      {
        "title": "User Onboarding Support",
        "description": "Setting up new user accounts, devices, and access in line with IT policies."
      },
      {
        "title": "Remote Support Skills",
        "description": "Assisting users remotely using screen-sharing and remote management tools."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Help Desk Technician",
        "description": "Handling tier-1 support requests and user issues across the organization."
      },
      "next_milestone": {
        "title": "IT Support Specialist",
        "description": "Taking on complex tickets and beginning to manage system configurations."
      },
      "ultimate_goal": {
        "title": "Systems Administrator",
        "description": "Owning server, network, and infrastructure administration for the organization."
      }
    }
  },
  {
    "job_title": "IT Coordinator",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "IT Operations Coordination",
        "description": "Coordinating IT activities, procurement, and vendor relationships across the organization."
      },
      {
        "title": "Asset & Inventory Management",
        "description": "Tracking and managing the lifecycle of hardware, software, and IT assets."
      },
      {
        "title": "Documentation & Reporting",
        "description": "Maintaining accurate IT records, procedures, and compliance documentation."
      },
      {
        "title": "Stakeholder & Project Support",
        "description": "Supporting IT projects and acting as the liaison between teams and vendors."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "IT Coordinator",
        "description": "Coordinating IT operations, asset management, and vendor activities."
      },
      "next_milestone": {
        "title": "IT Operations Manager",
        "description": "Managing IT projects, budgets, and service delivery at an operational level."
      },
      "ultimate_goal": {
        "title": "IT Director",
        "description": "Leading IT strategy, governance, and organizational transformation."
      }
    }
  },
  {
    "job_title": "Systems Integration Manager",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Enterprise Integration Architecture",
        "description": "Designing middleware and API-led integration patterns that connect enterprise systems."
      },
      {
        "title": "ERP & Platform Connectivity",
        "description": "Integrating ERP systems with downstream applications and data platforms."
      },
      {
        "title": "Project & Stakeholder Management",
        "description": "Leading complex integration programs with cross-functional teams and vendors."
      },
      {
        "title": "Data Synchronization",
        "description": "Ensuring accurate, consistent data flow between systems through well-governed integrations."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Systems Integration Manager",
        "description": "Managing enterprise system integrations across platforms and business units."
      },
      "next_milestone": {
        "title": "Enterprise Integration Architect",
        "description": "Designing integration frameworks that scale across the entire organization."
      },
      "ultimate_goal": {
        "title": "Chief Integration Officer / Enterprise Architect",
        "description": "Defining the enterprise integration strategy and owning the systems landscape."
      }
    }
  },
  {
    "job_title": "IT Specialist",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "System Configuration & Hardening",
        "description": "Configuring and securing servers and endpoints to organizational security standards."
      },
      {
        "title": "Network & Infrastructure Support",
        "description": "Supporting network connectivity, server operations, and infrastructure reliability."
      },
      {
        "title": "Scripting & Automation",
        "description": "Automating repetitive IT tasks using shell and PowerShell scripting."
      },
      {
        "title": "Incident & Patch Management",
        "description": "Responding to incidents and keeping systems patched and compliant."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "IT Specialist",
        "description": "Supporting and maintaining infrastructure, users, and IT systems."
      },
      "next_milestone": {
        "title": "Systems Administrator",
        "description": "Owning administration of servers, directories, and network infrastructure."
      },
      "ultimate_goal": {
        "title": "Infrastructure Engineer / IT Manager",
        "description": "Leading infrastructure operations or managing the IT function for the organization."
      }
    }
  },
  {
    "job_title": "Technical Analyst",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Technical Problem Analysis",
        "description": "Investigating complex system issues using data, logs, and structured root-cause methods."
      },
      {
        "title": "Requirements & Specification",
        "description": "Translating business needs into detailed functional and technical specifications."
      },
      {
        "title": "Systems Integration Support",
        "description": "Analyzing integration touchpoints and identifying gaps between connected platforms."
      },
      {
        "title": "Reporting & Insights",
        "description": "Producing data-backed analysis and technical reports to inform decision making."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Technical Analyst",
        "description": "Analyzing technical systems and translating requirements into actionable specifications."
      },
      "next_milestone": {
        "title": "Senior Technical Analyst",
        "description": "Leading analysis workstreams and managing stakeholder relationships independently."
      },
      "ultimate_goal": {
        "title": "Solutions Architect / IT Manager",
        "description": "Designing integrated IT solutions or managing technology delivery at scale."
      }
    }
  },
  {
    "job_title": "Release Engineer",
    "domain": "DevOps",
    "core_competencies": [
      {
        "title": "Release Pipeline Management",
        "description": "Building and maintaining automated CI/CD pipelines that deliver software reliably."
      },
      {
        "title": "Deployment Strategy",
        "description": "Designing blue-green, canary, and rolling deployment strategies to minimize risk."
      },
      {
        "title": "Artifact & Version Control",
        "description": "Managing build artifacts, dependencies, and binary repositories across the release lifecycle."
      },
      {
        "title": "Change Control",
        "description": "Coordinating change advisory processes and ensuring releases comply with governance standards."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Release Engineer",
        "description": "Owning the release pipeline and ensuring software is delivered safely to production."
      },
      "next_milestone": {
        "title": "Senior Release Engineer",
        "description": "Designing progressive delivery systems and leading release governance programs."
      },
      "ultimate_goal": {
        "title": "Platform Engineer / DevOps Architect",
        "description": "Building internal developer platforms and defining organization-wide deployment standards."
      }
    }
  },
  {
    "job_title": "Oracle Developer",
    "domain": "Data",
    "core_competencies": [
      {
        "title": "Oracle Database Programming",
        "description": "Writing advanced PL/SQL procedures, triggers, and packages for enterprise applications."
      },
      {
        "title": "Data Modeling & Schema Design",
        "description": "Designing normalized schemas and physical data models for Oracle environments."
      },
      {
        "title": "Application Forms & Reporting",
        "description": "Building Oracle Forms and Reports to surface data for business users."
      },
      {
        "title": "Database Performance Optimization",
        "description": "Tuning queries and execution plans to ensure Oracle database efficiency at scale."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Oracle Developer",
        "description": "Developing and maintaining Oracle database applications and PL/SQL solutions."
      },
      "next_milestone": {
        "title": "Senior Oracle Developer",
        "description": "Leading Oracle application architecture and driving cloud migration initiatives."
      },
      "ultimate_goal": {
        "title": "Oracle Architect / Data Platform Lead",
        "description": "Setting Oracle and cloud database strategy for the enterprise."
      }
    }
  },
  {
    "job_title": "JavaScript Developer",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "JavaScript Ecosystem Mastery",
        "description": "Deep proficiency in modern JavaScript and TypeScript across frontend and backend contexts."
      },
      {
        "title": "Asynchronous & Event-Driven Programming",
        "description": "Building non-blocking applications using promises, async/await, and event emitters."
      },
      {
        "title": "Frontend Framework Development",
        "description": "Crafting dynamic user interfaces using React, Vue, or Angular component frameworks."
      },
      {
        "title": "Full Stack JavaScript",
        "description": "Developing end-to-end JavaScript applications with Node.js and REST or GraphQL APIs."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "JavaScript Developer",
        "description": "Building web applications and services using JavaScript across the stack."
      },
      "next_milestone": {
        "title": "Senior JS Engineer",
        "description": "Leading frontend or full-stack development and driving JavaScript best practices."
      },
      "ultimate_goal": {
        "title": "Frontend Architect / Lead Engineer",
        "description": "Owning frontend platform decisions and mentoring a team of JS engineers."
      }
    }
  },
  {
    "job_title": "Platform Engineer",
    "domain": "DevOps",
    "core_competencies": [
      {
        "title": "Internal Developer Platform Design",
        "description": "Building self-service infrastructure platforms that increase developer productivity."
      },
      {
        "title": "Container & Kubernetes Expertise",
        "description": "Managing complex Kubernetes environments with advanced networking and scheduling configurations."
      },
      {
        "title": "GitOps & Automation",
        "description": "Implementing GitOps workflows and infrastructure automation at scale."
      },
      {
        "title": "Developer Experience",
        "description": "Reducing cognitive load for engineering teams through golden paths and tooling standards."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Platform Engineer",
        "description": "Building the infrastructure platforms that development teams rely on daily."
      },
      "next_milestone": {
        "title": "Senior Platform Engineer",
        "description": "Designing multi-cluster Kubernetes platforms and leading platform strategy."
      },
      "ultimate_goal": {
        "title": "Head of Platform Engineering",
        "description": "Defining the internal developer platform vision and leading the platform team."
      }
    }
  },
  {
    "job_title": "Systems Integration Engineer",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "API & Middleware Integration",
        "description": "Connecting enterprise systems through well-designed APIs and integration middleware."
      },
      {
        "title": "Data Transformation",
        "description": "Mapping and converting data between system formats to enable seamless exchange."
      },
      {
        "title": "ERP & Platform Connectivity",
        "description": "Integrating ERP and business platforms with operational and analytics systems."
      },
      {
        "title": "Integration Testing",
        "description": "Validating end-to-end data flows and system interactions in complex environments."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Integration Engineer",
        "description": "Building and maintaining integrations between enterprise platforms and services."
      },
      "next_milestone": {
        "title": "Senior Integration Engineer",
        "description": "Designing integration architectures and leading complex migration projects."
      },
      "ultimate_goal": {
        "title": "Enterprise Integration Architect",
        "description": "Defining the integration framework and API strategy across the organization."
      }
    }
  },
  {
    "job_title": "Cloud Security Specialist",
    "domain": "Cybersecurity",
    "core_competencies": [
      {
        "title": "Cloud Security Posture Management",
        "description": "Continuously assessing and improving the security configuration of cloud environments."
      },
      {
        "title": "Identity & Access in the Cloud",
        "description": "Managing cloud IAM policies to enforce least-privilege access across services."
      },
      {
        "title": "Compliance & Cloud Governance",
        "description": "Aligning cloud deployments to frameworks such as SOC 2, CIS Benchmarks, and CNAPP."
      },
      {
        "title": "Threat Detection in Cloud",
        "description": "Monitoring cloud environments for anomalies and responding to cloud-native threats."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Cloud Security Specialist",
        "description": "Securing cloud infrastructure through configuration management and threat monitoring."
      },
      "next_milestone": {
        "title": "Senior Cloud Security Engineer",
        "description": "Designing cloud security architectures and leading CSPM implementation programs."
      },
      "ultimate_goal": {
        "title": "Cloud Security Architect",
        "description": "Defining the enterprise cloud security strategy across AWS, Azure, and GCP."
      }
    }
  },
  {
    "job_title": "Digital Forensics Analyst",
    "domain": "Cybersecurity",
    "core_competencies": [
      {
        "title": "Digital Evidence Collection",
        "description": "Acquiring and preserving digital evidence in a forensically sound manner."
      },
      {
        "title": "Malware & Memory Analysis",
        "description": "Analyzing malicious code and memory artifacts to understand attacker behavior."
      },
      {
        "title": "Log & Network Forensics",
        "description": "Reconstructing incidents through log analysis and network traffic investigation."
      },
      {
        "title": "Chain of Custody & Reporting",
        "description": "Documenting forensic findings for legal proceedings and incident reports."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Digital Forensics Analyst",
        "description": "Investigating security incidents through digital evidence analysis."
      },
      "next_milestone": {
        "title": "Senior Forensics Analyst",
        "description": "Leading complex investigations and developing forensic tooling and methodologies."
      },
      "ultimate_goal": {
        "title": "Forensics Lead / Incident Response Director",
        "description": "Building and managing the digital forensics and incident response capability."
      }
    }
  },
  {
    "job_title": "IT Security Engineer",
    "domain": "Cybersecurity",
    "core_competencies": [
      {
        "title": "Security Infrastructure Management",
        "description": "Deploying and maintaining firewalls, SIEM platforms, and endpoint protection systems."
      },
      {
        "title": "Vulnerability Assessment",
        "description": "Scanning and evaluating systems to identify and prioritize security weaknesses."
      },
      {
        "title": "Patch & Hardening Management",
        "description": "Keeping systems secure through systematic patching and configuration hardening."
      },
      {
        "title": "Incident Response Operations",
        "description": "Investigating and containing security incidents within defined response procedures."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "IT Security Engineer",
        "description": "Implementing and maintaining security controls across organizational systems."
      },
      "next_milestone": {
        "title": "Senior Security Engineer",
        "description": "Leading threat modeling efforts and designing security infrastructure improvements."
      },
      "ultimate_goal": {
        "title": "Security Architect",
        "description": "Defining enterprise security architecture and driving organization-wide security maturity."
      }
    }
  },
  {
    "job_title": "Information Assurance Analyst",
    "domain": "Cybersecurity",
    "core_competencies": [
      {
        "title": "Regulatory Compliance",
        "description": "Assessing and ensuring alignment to FISMA, NIST, ISO 27001, and other frameworks."
      },
      {
        "title": "Security Auditing",
        "description": "Conducting audits of controls, policies, and procedures to identify compliance gaps."
      },
      {
        "title": "Policy Documentation",
        "description": "Writing and maintaining security policies, standards, and procedures for the organization."
      },
      {
        "title": "Continuous Monitoring",
        "description": "Implementing programs that ensure ongoing visibility into the security and compliance posture."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Information Assurance Analyst",
        "description": "Ensuring systems meet regulatory and compliance requirements through auditing and documentation."
      },
      "next_milestone": {
        "title": "Senior IA Analyst / Compliance Lead",
        "description": "Leading compliance programs and managing relationships with auditors and regulators."
      },
      "ultimate_goal": {
        "title": "CISO / GRC Director",
        "description": "Owning the governance, risk, and compliance function at the executive level."
      }
    }
  },
  {
    "job_title": "Security Systems Administrator",
    "domain": "Cybersecurity",
    "core_competencies": [
      {
        "title": "Security Platform Administration",
        "description": "Managing SIEM, endpoint protection, and identity platforms that defend the organization."
      },
      {
        "title": "Access Control Management",
        "description": "Administering user privileges and directory services to enforce least-privilege access."
      },
      {
        "title": "Patch & Vulnerability Lifecycle",
        "description": "Tracking and remediating vulnerabilities across managed systems in a timely manner."
      },
      {
        "title": "Security Baseline Enforcement",
        "description": "Applying and maintaining security configuration standards across the server environment."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Security Systems Administrator",
        "description": "Administering security platforms and enforcing access and configuration standards."
      },
      "next_milestone": {
        "title": "Security Engineer",
        "description": "Designing and implementing security controls and responding to threat detections."
      },
      "ultimate_goal": {
        "title": "Security Architect",
        "description": "Defining enterprise security standards and designing defense-in-depth architectures."
      }
    }
  },
  {
    "job_title": "Computer Systems Analyst",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "System Feasibility & Analysis",
        "description": "Evaluating existing systems to identify gaps, inefficiencies, and improvement opportunities."
      },
      {
        "title": "Business Process Re-engineering",
        "description": "Redesigning workflows and processes to align with new system capabilities."
      },
      {
        "title": "ERP & Integration Knowledge",
        "description": "Understanding how enterprise platforms connect and supporting system lifecycle decisions."
      },
      {
        "title": "UAT Coordination",
        "description": "Facilitating user acceptance testing to validate system changes meet business needs."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Computer Systems Analyst",
        "description": "Analyzing and improving organizational systems to better serve business operations."
      },
      "next_milestone": {
        "title": "Senior Systems Analyst",
        "description": "Leading analysis engagements and driving technology change programs."
      },
      "ultimate_goal": {
        "title": "Enterprise Architect",
        "description": "Designing the organization's technology landscape and transformation roadmap."
      }
    }
  },
  {
    "job_title": "Network and Computer Systems Administrator",
    "domain": "Networking",
    "core_competencies": [
      {
        "title": "Network & Server Administration",
        "description": "Managing both network infrastructure and server systems within a unified IT function."
      },
      {
        "title": "Directory & Identity Services",
        "description": "Maintaining Active Directory, DNS, and DHCP to support user and device access."
      },
      {
        "title": "Security Hardening",
        "description": "Applying patches, firewall rules, and baseline configurations to reduce attack surface."
      },
      {
        "title": "Backup & Business Continuity",
        "description": "Implementing data protection and disaster recovery plans to ensure operational resilience."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Network & Systems Admin",
        "description": "Managing combined network and server infrastructure for organizational operations."
      },
      "next_milestone": {
        "title": "Senior Systems / Network Engineer",
        "description": "Leading infrastructure projects and introducing automation across the environment."
      },
      "ultimate_goal": {
        "title": "Infrastructure Architect",
        "description": "Designing converged network and compute infrastructure strategy for the organization."
      }
    }
  },
  {
    "job_title": "Software QA Analyst",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "Test Case Design",
        "description": "Designing comprehensive test cases that cover functional, regression, and edge-case scenarios."
      },
      {
        "title": "Bug Tracking & Reporting",
        "description": "Logging, triaging, and communicating defects clearly to development and product teams."
      },
      {
        "title": "Automated Testing",
        "description": "Building and maintaining automated test scripts that accelerate quality verification."
      },
      {
        "title": "API & Integration Validation",
        "description": "Testing API contracts and end-to-end integration flows for correctness."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Software QA Analyst",
        "description": "Ensuring software quality through manual and automated testing practices."
      },
      "next_milestone": {
        "title": "Senior QA Engineer",
        "description": "Leading test automation strategy and defining quality gates for releases."
      },
      "ultimate_goal": {
        "title": "QA Manager / Head of Quality",
        "description": "Owning the quality function and embedding a culture of continuous testing."
      }
    }
  },
  {
    "job_title": "Artificial Intelligence Engineer",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "Deep Learning & Neural Networks",
        "description": "Designing and training neural network architectures for production AI applications."
      },
      {
        "title": "Large Language Model Integration",
        "description": "Embedding LLMs into products through fine-tuning, prompting, and inference optimization."
      },
      {
        "title": "Model Deployment & Serving",
        "description": "Packaging and deploying AI models to scalable, production-grade serving infrastructure."
      },
      {
        "title": "NLP & Feature Engineering",
        "description": "Processing and transforming text and structured data to power AI model inputs."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "AI Engineer",
        "description": "Building and deploying AI models and integrating them into production systems."
      },
      "next_milestone": {
        "title": "Senior AI Engineer",
        "description": "Leading AI system design and scaling models to enterprise-grade workloads."
      },
      "ultimate_goal": {
        "title": "AI Architect / Head of AI Engineering",
        "description": "Defining the organization's AI platform strategy and leading the engineering team."
      }
    }
  },
  {
    "job_title": "Big Data Engineer",
    "domain": "Data",
    "core_competencies": [
      {
        "title": "Distributed Data Processing",
        "description": "Processing massive datasets across distributed compute clusters using batch and streaming frameworks."
      },
      {
        "title": "Data Lake Architecture",
        "description": "Designing and managing scalable data lakes that store raw and processed data at petabyte scale."
      },
      {
        "title": "Streaming Data Pipelines",
        "description": "Building real-time data ingestion and processing pipelines for high-throughput use cases."
      },
      {
        "title": "Cloud-Based Big Data Platforms",
        "description": "Leveraging cloud-native big data services for scalable, cost-effective data processing."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Big Data Engineer",
        "description": "Building infrastructure that processes and manages data at massive scale."
      },
      "next_milestone": {
        "title": "Senior Big Data Engineer",
        "description": "Architecting real-time streaming platforms and leading complex data migration projects."
      },
      "ultimate_goal": {
        "title": "Data Platform Architect",
        "description": "Defining the enterprise big data strategy and lakehouse architecture."
      }
    }
  },
  {
    "job_title": "Splunk Engineer",
    "domain": "Cybersecurity",
    "core_competencies": [
      {
        "title": "SIEM Platform Management",
        "description": "Administering and tuning Splunk environments for optimal threat detection and performance."
      },
      {
        "title": "Log Ingestion & Parsing",
        "description": "Onboarding diverse data sources and parsing log formats for security and operational use."
      },
      {
        "title": "Detection Rule Engineering",
        "description": "Writing correlation rules and alerts that surface meaningful security events."
      },
      {
        "title": "Security Dashboarding",
        "description": "Building dashboards that give SOC teams clear visibility into the security landscape."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Splunk Engineer",
        "description": "Building and maintaining Splunk-based security monitoring and analytics solutions."
      },
      "next_milestone": {
        "title": "Senior Splunk / SIEM Engineer",
        "description": "Designing enterprise SIEM architectures and leading SOC automation programs."
      },
      "ultimate_goal": {
        "title": "Security Operations Lead / SIEM Architect",
        "description": "Defining the security operations platform strategy and leading the SOC engineering team."
      }
    }
  },
  {
    "job_title": "Android Developer",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "Android Application Development",
        "description": "Building native Android applications using Kotlin and modern Jetpack components."
      },
      {
        "title": "Mobile Architecture Patterns",
        "description": "Implementing MVVM and clean architecture for scalable, testable Android codebases."
      },
      {
        "title": "UI & Material Design",
        "description": "Creating responsive, accessible Android UIs that follow Material Design guidelines."
      },
      {
        "title": "Performance & Testing",
        "description": "Profiling apps for memory and battery efficiency and maintaining coverage through unit tests."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Android Developer",
        "description": "Building and shipping native Android applications to the Google Play Store."
      },
      "next_milestone": {
        "title": "Senior Android Engineer",
        "description": "Leading Android platform decisions and improving code architecture standards."
      },
      "ultimate_goal": {
        "title": "Mobile Architect / Engineering Lead",
        "description": "Owning the Android platform strategy and leading a mobile engineering team."
      }
    }
  },
  {
    "job_title": "Application Security Engineer",
    "domain": "Cybersecurity",
    "core_competencies": [
      {
        "title": "Secure Development Lifecycle",
        "description": "Embedding security practices into every stage of the software development process."
      },
      {
        "title": "Static & Dynamic Code Analysis",
        "description": "Using SAST and DAST tools to identify vulnerabilities in application code and runtime."
      },
      {
        "title": "Web Application Security",
        "description": "Testing for and remediating OWASP Top 10 vulnerabilities in web applications."
      },
      {
        "title": "Developer Security Enablement",
        "description": "Equipping development teams with knowledge and tooling to write secure code."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "AppSec Engineer",
        "description": "Securing software throughout the development lifecycle through testing and code review."
      },
      "next_milestone": {
        "title": "Senior AppSec Engineer",
        "description": "Designing DevSecOps pipelines and leading application security programs."
      },
      "ultimate_goal": {
        "title": "Security Architect / Head of AppSec",
        "description": "Defining application security strategy and embedding security at the platform level."
      }
    }
  },
  {
    "job_title": "Exchange Administrator",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Email Platform Administration",
        "description": "Managing Microsoft Exchange environments including mailboxes, mail flow, and availability."
      },
      {
        "title": "Email Security",
        "description": "Configuring anti-spam, anti-phishing, and encryption controls for email communications."
      },
      {
        "title": "Cloud Messaging Migration",
        "description": "Planning and executing migrations from on-premises Exchange to Exchange Online or Microsoft 365."
      },
      {
        "title": "Directory & Identity Integration",
        "description": "Integrating Exchange with Active Directory and Azure AD for unified identity management."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Exchange Administrator",
        "description": "Managing enterprise email infrastructure and ensuring reliable messaging services."
      },
      "next_milestone": {
        "title": "Messaging & Collaboration Engineer",
        "description": "Leading Microsoft 365 migrations and modernizing collaboration platforms."
      },
      "ultimate_goal": {
        "title": "M365 Architect / IT Infrastructure Lead",
        "description": "Defining the enterprise collaboration and identity strategy across the organization."
      }
    }
  },
  {
    "job_title": "Storage Engineer",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "SAN & NAS Administration",
        "description": "Managing storage networks and NAS systems that serve enterprise data workloads."
      },
      {
        "title": "Storage Performance Tuning",
        "description": "Optimizing storage configurations for throughput, IOPS, and latency requirements."
      },
      {
        "title": "Backup & Replication",
        "description": "Implementing data protection and replication strategies to meet RTO and RPO targets."
      },
      {
        "title": "Capacity Planning",
        "description": "Forecasting storage growth and planning infrastructure upgrades to meet future demand."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Storage Engineer",
        "description": "Managing enterprise storage infrastructure for performance and availability."
      },
      "next_milestone": {
        "title": "Senior Storage Engineer",
        "description": "Leading storage architecture decisions and cloud storage migration initiatives."
      },
      "ultimate_goal": {
        "title": "Storage Architect / Infrastructure Lead",
        "description": "Defining the enterprise storage and data protection strategy."
      }
    }
  },
  {
    "job_title": "Business Intelligence Analyst",
    "domain": "Data",
    "core_competencies": [
      {
        "title": "BI Report & Dashboard Development",
        "description": "Building interactive dashboards and reports that make data accessible to decision-makers."
      },
      {
        "title": "Data Modeling for BI",
        "description": "Designing dimensional models and semantic layers that power fast, accurate reporting."
      },
      {
        "title": "ETL & Data Preparation",
        "description": "Transforming and loading data into warehouses to serve business intelligence workloads."
      },
      {
        "title": "KPI Design & Storytelling",
        "description": "Defining key metrics and presenting data narratives that drive business action."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "BI Analyst",
        "description": "Building dashboards and reporting solutions that support business decision-making."
      },
      "next_milestone": {
        "title": "Senior BI Analyst / BI Developer",
        "description": "Owning the BI platform and leading complex data modeling projects."
      },
      "ultimate_goal": {
        "title": "Head of Analytics / BI Architect",
        "description": "Defining the analytics strategy and data visualization standards for the organization."
      }
    }
  },
  {
    "job_title": "Enterprise Architect",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Enterprise Architecture Frameworks",
        "description": "Applying TOGAF and ArchiMate to design coherent, aligned technology landscapes."
      },
      {
        "title": "Technology Roadmapping",
        "description": "Developing multi-year technology roadmaps that align IT investments to business strategy."
      },
      {
        "title": "Cloud & Digital Transformation",
        "description": "Guiding organizations through cloud adoption and digital capability building."
      },
      {
        "title": "IT Governance & Standards",
        "description": "Establishing architectural principles and governance processes for technology decisions."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Enterprise Architect",
        "description": "Designing the organizational technology landscape and ensuring strategic alignment."
      },
      "next_milestone": {
        "title": "Principal Enterprise Architect",
        "description": "Leading enterprise-wide transformation programs and mentoring architecture teams."
      },
      "ultimate_goal": {
        "title": "CTO / Chief Architect",
        "description": "Setting the technology vision and innovation direction at the executive level."
      }
    }
  },
  {
    "job_title": "UI Designer",
    "domain": "Design",
    "core_competencies": [
      {
        "title": "Visual Interface Design",
        "description": "Creating pixel-perfect interfaces with strong typography, color, and visual hierarchy."
      },
      {
        "title": "Design Systems & Components",
        "description": "Building scalable component libraries that ensure visual consistency across products."
      },
      {
        "title": "Accessibility & Inclusive Design",
        "description": "Designing interfaces that meet WCAG standards and serve diverse user needs."
      },
      {
        "title": "Prototyping & Handoff",
        "description": "Creating interactive prototypes and delivering precise design specs to engineering teams."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "UI Designer",
        "description": "Crafting polished visual interfaces for web and mobile products."
      },
      "next_milestone": {
        "title": "Senior UI Designer",
        "description": "Leading design system development and setting visual standards for the product."
      },
      "ultimate_goal": {
        "title": "Design Lead / Head of Product Design",
        "description": "Owning the end-to-end product design direction and building the design team."
      }
    }
  },
  {
    "job_title": "Webmaster",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "Website Management & Maintenance",
        "description": "Keeping websites updated, secure, and performant through regular maintenance activities."
      },
      {
        "title": "SEO & Web Optimization",
        "description": "Improving organic discoverability and core web vitals through technical SEO practices."
      },
      {
        "title": "CMS & Content Operations",
        "description": "Managing content workflows and publishing using CMS platforms at scale."
      },
      {
        "title": "Server & DNS Management",
        "description": "Administering hosting environments, SSL certificates, and domain configuration."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Webmaster",
        "description": "Managing and maintaining the organization's web presence and digital properties."
      },
      "next_milestone": {
        "title": "Web Developer / Digital Manager",
        "description": "Building new web features and taking ownership of digital experience strategy."
      },
      "ultimate_goal": {
        "title": "Head of Digital / Web Lead",
        "description": "Defining the organization's web strategy and leading digital teams."
      }
    }
  },
  {
    "job_title": "NOC Specialist",
    "domain": "Networking",
    "core_competencies": [
      {
        "title": "Network Monitoring & Alerting",
        "description": "Continuously monitoring network health and responding to performance alerts in real time."
      },
      {
        "title": "Incident Triage & Escalation",
        "description": "Identifying, classifying, and escalating network incidents following defined procedures."
      },
      {
        "title": "Troubleshooting & Resolution",
        "description": "Diagnosing network and system issues quickly to minimize downtime and service impact."
      },
      {
        "title": "ITIL-Based Operations",
        "description": "Following structured incident and change management processes within an ITSM framework."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "NOC Specialist",
        "description": "Monitoring network infrastructure and responding to operational incidents around the clock."
      },
      "next_milestone": {
        "title": "Network Engineer",
        "description": "Taking ownership of network configuration, upgrades, and proactive maintenance."
      },
      "ultimate_goal": {
        "title": "NOC Manager / Network Architect",
        "description": "Leading network operations or designing large-scale network infrastructure."
      }
    }
  },
  {
    "job_title": "Disaster Recovery Specialist",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Business Continuity Planning",
        "description": "Developing and maintaining plans that ensure critical operations survive major disruptions."
      },
      {
        "title": "Backup & Replication Management",
        "description": "Implementing data protection solutions aligned to defined RTO and RPO objectives."
      },
      {
        "title": "Failover Testing & Drills",
        "description": "Regularly testing recovery procedures to validate effectiveness and uncover gaps."
      },
      {
        "title": "Risk & Crisis Communication",
        "description": "Assessing disaster scenarios and managing stakeholder communication during recovery events."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Disaster Recovery Specialist",
        "description": "Designing and testing recovery strategies to protect organizational operations."
      },
      "next_milestone": {
        "title": "Senior DR / Business Continuity Manager",
        "description": "Owning the enterprise business continuity program and leading cross-team DR exercises."
      },
      "ultimate_goal": {
        "title": "Head of Resilience / Infrastructure Director",
        "description": "Defining organizational resilience strategy and leading all aspects of continuity planning."
      }
    }
  },
  {
    "job_title": "Infrastructure Analyst",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Infrastructure Assessment",
        "description": "Evaluating existing infrastructure for performance gaps, risks, and optimization opportunities."
      },
      {
        "title": "Capacity & Cost Analysis",
        "description": "Forecasting infrastructure needs and analyzing costs to guide procurement decisions."
      },
      {
        "title": "IaC & Automation Adoption",
        "description": "Identifying opportunities to introduce infrastructure automation and modern tooling."
      },
      {
        "title": "Monitoring Strategy",
        "description": "Designing monitoring frameworks that provide visibility across the infrastructure estate."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Infrastructure Analyst",
        "description": "Analyzing and reporting on infrastructure health, performance, and capacity."
      },
      "next_milestone": {
        "title": "Infrastructure Engineer",
        "description": "Taking ownership of infrastructure design and hands-on system administration."
      },
      "ultimate_goal": {
        "title": "Infrastructure Architect",
        "description": "Defining the organization's infrastructure vision and transformation strategy."
      }
    }
  },
  {
    "job_title": "Quantitative Analyst",
    "domain": "Data",
    "core_competencies": [
      {
        "title": "Mathematical & Statistical Modeling",
        "description": "Building quantitative models using advanced statistics, calculus, and linear algebra."
      },
      {
        "title": "Financial Data Analysis",
        "description": "Analyzing market data, time series, and financial instruments to inform investment decisions."
      },
      {
        "title": "Algorithmic Model Development",
        "description": "Developing and backtesting algorithmic strategies using machine learning and simulation."
      },
      {
        "title": "Risk & Portfolio Optimization",
        "description": "Applying quantitative methods to measure and manage financial risk and portfolio performance."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Quantitative Analyst",
        "description": "Applying mathematical models to analyze financial data and support trading decisions."
      },
      "next_milestone": {
        "title": "Senior Quantitative Analyst",
        "description": "Leading model development and contributing to trading strategy and risk frameworks."
      },
      "ultimate_goal": {
        "title": "Head of Quantitative Research",
        "description": "Directing the quant research agenda and managing a team of quantitative analysts."
      }
    }
  },
  {
    "job_title": "Technical Support Engineer",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Deep Technical Troubleshooting",
        "description": "Resolving complex product and infrastructure issues through systematic root-cause analysis."
      },
      {
        "title": "API & Integration Debugging",
        "description": "Diagnosing integration failures and API issues in complex multi-system environments."
      },
      {
        "title": "Customer-Facing Communication",
        "description": "Translating technical findings into clear, actionable guidance for customers."
      },
      {
        "title": "Escalation & Knowledge Management",
        "description": "Documenting solutions and escalating critical issues within defined SLA frameworks."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Technical Support Engineer",
        "description": "Providing expert technical support for complex products and integrations."
      },
      "next_milestone": {
        "title": "Senior Support Engineer",
        "description": "Leading complex escalations and developing technical knowledge base programs."
      },
      "ultimate_goal": {
        "title": "Support Engineering Manager",
        "description": "Managing a support engineering team and improving the support function at scale."
      }
    }
  },
  {
    "job_title": "Customer Support Specialist",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Customer Communication",
        "description": "Handling customer inquiries with empathy, clarity, and a focus on first-contact resolution."
      },
      {
        "title": "CRM & Ticketing Systems",
        "description": "Managing customer interactions and case data within CRM and support platforms."
      },
      {
        "title": "Product & Technical Knowledge",
        "description": "Developing deep familiarity with products and services to resolve issues effectively."
      },
      {
        "title": "Escalation Management",
        "description": "Routing complex issues to the right team while keeping customers informed throughout."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Customer Support Specialist",
        "description": "Resolving customer issues and delivering positive support experiences."
      },
      "next_milestone": {
        "title": "Senior Support Specialist / Team Lead",
        "description": "Handling complex escalations and mentoring junior support team members."
      },
      "ultimate_goal": {
        "title": "Support Manager / Head of Customer Success",
        "description": "Leading the support function and building customer success programs at scale."
      }
    }
  },
  {
    "job_title": "Desktop Support Specialist",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Endpoint Device Management",
        "description": "Deploying, configuring, and maintaining end-user devices across the organization."
      },
      {
        "title": "OS & Application Support",
        "description": "Resolving issues with operating systems and business applications for end users."
      },
      {
        "title": "User Onboarding & Offboarding",
        "description": "Setting up and decommissioning user environments in line with IT policies."
      },
      {
        "title": "Asset Lifecycle Management",
        "description": "Tracking hardware assets from procurement through retirement and replacement."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Desktop Support Specialist",
        "description": "Supporting end users with hardware, software, and device management needs."
      },
      "next_milestone": {
        "title": "IT Support Engineer",
        "description": "Managing more complex infrastructure and taking on systems administration tasks."
      },
      "ultimate_goal": {
        "title": "Desktop Support Manager / IT Administrator",
        "description": "Leading the endpoint support team and defining device management strategy."
      }
    }
  },
  {
    "job_title": "Product Manager",
    "domain": "Product",
    "core_competencies": [
      {
        "title": "Product Strategy & Roadmapping",
        "description": "Defining the product vision and translating it into a prioritized delivery roadmap."
      },
      {
        "title": "User Research & Discovery",
        "description": "Uncovering user needs through research, interviews, and data-driven discovery."
      },
      {
        "title": "Cross-Functional Leadership",
        "description": "Aligning engineering, design, and business stakeholders around shared product goals."
      },
      {
        "title": "Metrics & Experimentation",
        "description": "Defining success metrics and running experiments to validate product decisions."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Product Manager",
        "description": "Owning product strategy and delivery for a specific product area."
      },
      "next_milestone": {
        "title": "Senior Product Manager",
        "description": "Managing complex product domains and influencing organizational product strategy."
      },
      "ultimate_goal": {
        "title": "VP of Product / Chief Product Officer",
        "description": "Defining company-wide product vision and leading the entire product organization."
      }
    }
  },
  {
    "job_title": "Engineering Project Manager",
    "domain": "Product",
    "core_competencies": [
      {
        "title": "Engineering Delivery Management",
        "description": "Planning and managing technical delivery across engineering teams using agile frameworks."
      },
      {
        "title": "Risk & Dependency Management",
        "description": "Identifying blockers and managing risks to keep complex projects on track."
      },
      {
        "title": "Budget & Resource Planning",
        "description": "Forecasting and managing project budgets, headcount, and timelines."
      },
      {
        "title": "Stakeholder Reporting",
        "description": "Communicating project status, milestones, and risks to executive stakeholders clearly."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Engineering Project Manager",
        "description": "Managing technical delivery programs across engineering and product teams."
      },
      "next_milestone": {
        "title": "Senior Engineering PM",
        "description": "Leading multi-team programs and driving process improvements across the organization."
      },
      "ultimate_goal": {
        "title": "Director of Engineering / PMO Lead",
        "description": "Setting delivery strategy and overseeing all engineering project management functions."
      }
    }
  },
  {
    "job_title": "IT Infra Manager",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Infrastructure Lifecycle Management",
        "description": "Overseeing hardware, software, and network infrastructure from procurement through decommission."
      },
      {
        "title": "Vendor & Contract Management",
        "description": "Managing supplier relationships and SLAs to ensure cost-effective service delivery."
      },
      {
        "title": "Budget & Cost Governance",
        "description": "Planning and controlling the IT infrastructure budget with a focus on efficiency."
      },
      {
        "title": "Team & Operations Leadership",
        "description": "Leading infrastructure teams and ensuring high availability across all environments."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "IT Infrastructure Manager",
        "description": "Managing the IT infrastructure team and ensuring operational reliability."
      },
      "next_milestone": {
        "title": "Senior IT Manager / Director",
        "description": "Overseeing broader IT operations and driving modernization initiatives."
      },
      "ultimate_goal": {
        "title": "CIO / VP of Technology",
        "description": "Setting the enterprise infrastructure vision and leading technology strategy."
      }
    }
  },
  {
    "job_title": "Ansible Operations Engineer",
    "domain": "DevOps",
    "core_competencies": [
      {
        "title": "Configuration Management",
        "description": "Automating system configuration across server fleets to ensure consistency at scale."
      },
      {
        "title": "Playbook & Role Design",
        "description": "Writing modular, idempotent Ansible playbooks and roles for complex infrastructure tasks."
      },
      {
        "title": "Infrastructure Automation",
        "description": "Reducing manual operations by integrating Ansible into CI/CD and deployment pipelines."
      },
      {
        "title": "Cross-Platform Orchestration",
        "description": "Automating operations across Linux, Windows, and cloud environments consistently."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Ansible Operations Engineer",
        "description": "Automating infrastructure configuration and management using Ansible."
      },
      "next_milestone": {
        "title": "Senior Infrastructure Automation Engineer",
        "description": "Designing automation frameworks that cover complex multi-tier environments."
      },
      "ultimate_goal": {
        "title": "Platform Engineer / DevOps Architect",
        "description": "Building the automation and infrastructure platform strategy for the organization."
      }
    }
  },
  {
    "job_title": "Artifactory Administrator",
    "domain": "DevOps",
    "core_competencies": [
      {
        "title": "Binary Repository Management",
        "description": "Managing artifact repositories to store, version, and distribute build outputs securely."
      },
      {
        "title": "CI/CD Pipeline Integration",
        "description": "Integrating artifact management into delivery pipelines for automated build promotion."
      },
      {
        "title": "Supply Chain Security",
        "description": "Scanning dependencies for vulnerabilities and enforcing secure artifact policies."
      },
      {
        "title": "Dependency & Package Governance",
        "description": "Establishing policies that control which third-party packages teams can consume."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Artifactory Administrator",
        "description": "Managing binary repositories and artifact governance for engineering teams."
      },
      "next_milestone": {
        "title": "Senior DevOps Engineer",
        "description": "Expanding into broader CI/CD platform design and supply chain security programs."
      },
      "ultimate_goal": {
        "title": "Platform Engineer / DevOps Lead",
        "description": "Leading the developer toolchain and build platform strategy organization-wide."
      }
    }
  },
  {
    "job_title": "Big Data Architect",
    "domain": "Data",
    "core_competencies": [
      {
        "title": "Lakehouse & Data Platform Architecture",
        "description": "Designing modern data lakehouse architectures that serve analytics and ML at scale."
      },
      {
        "title": "Distributed Processing Design",
        "description": "Architecting Spark, Kafka, and Hadoop-based pipelines for high-volume data workloads."
      },
      {
        "title": "Schema & Metadata Management",
        "description": "Designing schema registries and data catalogs that maintain data consistency and lineage."
      },
      {
        "title": "Cloud-Native Big Data Strategy",
        "description": "Selecting and integrating cloud-managed big data services for cost and performance optimization."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Big Data Architect",
        "description": "Designing large-scale data infrastructure and platform architecture."
      },
      "next_milestone": {
        "title": "Principal Data Architect",
        "description": "Defining data platform standards and driving data mesh and lakehouse adoption."
      },
      "ultimate_goal": {
        "title": "Chief Data Architect / VP of Data Engineering",
        "description": "Setting the enterprise data architecture vision and leading the data engineering organization."
      }
    }
  },
  {
    "job_title": "AI Engineer",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "LLM Application Development",
        "description": "Building production-grade applications powered by large language models and generative AI."
      },
      {
        "title": "RAG & Retrieval Architecture",
        "description": "Designing retrieval-augmented generation systems that ground LLM outputs in trusted data."
      },
      {
        "title": "AI Model Integration",
        "description": "Embedding AI capabilities into products through APIs, SDKs, and inference infrastructure."
      },
      {
        "title": "Prompt Engineering & Evaluation",
        "description": "Designing, testing, and optimizing prompts to reliably steer model behavior."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "AI Engineer",
        "description": "Building LLM-powered applications and AI integration systems."
      },
      "next_milestone": {
        "title": "Senior AI Engineer",
        "description": "Designing agentic AI architectures and leading AI product integration teams."
      },
      "ultimate_goal": {
        "title": "AI Architect / Head of AI Engineering",
        "description": "Defining the organization's AI platform and generative AI strategy."
      }
    }
  },
  {
    "job_title": "AI Research Scientist",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "Deep Learning Research",
        "description": "Investigating and advancing novel neural network architectures and training methodologies."
      },
      {
        "title": "Mathematical Foundations",
        "description": "Applying linear algebra, probability theory, and optimization to model design challenges."
      },
      {
        "title": "Reinforcement Learning",
        "description": "Designing RL systems and reward structures that enable agents to learn complex behaviors."
      },
      {
        "title": "Research Methodology",
        "description": "Designing rigorous experiments and communicating findings through publications and benchmarks."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "AI Research Scientist",
        "description": "Conducting original research into deep learning, RL, and foundation model techniques."
      },
      "next_milestone": {
        "title": "Senior Research Scientist",
        "description": "Leading independent research directions and publishing impactful findings."
      },
      "ultimate_goal": {
        "title": "Research Director / Principal Scientist",
        "description": "Setting the research agenda for an AI lab or organization."
      }
    }
  },
  {
    "job_title": "AI Solutions Architect",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "AI System Design",
        "description": "Architecting end-to-end AI solutions that align technical capabilities with business outcomes."
      },
      {
        "title": "LLM & RAG Architecture",
        "description": "Designing scalable LLM-powered pipelines including retrieval, fine-tuning, and evaluation."
      },
      {
        "title": "Cloud AI Platform Strategy",
        "description": "Selecting and integrating cloud AI services to build cost-effective, scalable intelligent systems."
      },
      {
        "title": "Responsible AI Design",
        "description": "Embedding ethics, fairness, and governance into AI solution architecture from the start."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "AI Solutions Architect",
        "description": "Designing and delivering enterprise-scale AI solutions across cloud platforms."
      },
      "next_milestone": {
        "title": "Principal AI Architect",
        "description": "Defining AI architecture standards and leading large-scale AI transformation programs."
      },
      "ultimate_goal": {
        "title": "Chief AI Officer / VP of AI",
        "description": "Setting the organizational AI vision and leading the AI strategy at executive level."
      }
    }
  },
  {
    "job_title": "AI Product Manager",
    "domain": "Product",
    "core_competencies": [
      {
        "title": "AI Product Strategy",
        "description": "Defining AI product vision, use cases, and roadmaps grounded in user need and model capability."
      },
      {
        "title": "LLM Feature Design",
        "description": "Translating user problems into well-scoped prompts, workflows, and AI-powered features."
      },
      {
        "title": "Responsible AI Product Governance",
        "description": "Embedding safety, transparency, and fairness standards into AI product development."
      },
      {
        "title": "Data & Model Evaluation",
        "description": "Understanding model behavior and using evaluation metrics to guide product improvement."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "AI Product Manager",
        "description": "Defining and delivering AI-powered products aligned to user and business needs."
      },
      "next_milestone": {
        "title": "Senior AI PM",
        "description": "Leading complex AI product areas and defining evaluation and governance frameworks."
      },
      "ultimate_goal": {
        "title": "VP of AI Product / Chief Product Officer",
        "description": "Setting the AI product vision and managing the AI-focused product organization."
      }
    }
  },
  {
    "job_title": "AI Ethicist",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "Algorithmic Fairness",
        "description": "Analyzing and mitigating bias in AI systems to ensure equitable outcomes across user groups."
      },
      {
        "title": "AI Governance & Policy",
        "description": "Developing policies and compliance frameworks that govern responsible AI development and use."
      },
      {
        "title": "Explainability & Transparency",
        "description": "Applying interpretability techniques to make AI decision-making understandable and auditable."
      },
      {
        "title": "Regulatory Compliance",
        "description": "Aligning AI systems to emerging regulations including the EU AI Act and GDPR."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "AI Ethicist",
        "description": "Ensuring AI systems are developed and deployed responsibly and equitably."
      },
      "next_milestone": {
        "title": "Senior AI Ethics Lead",
        "description": "Defining governance frameworks and advising product teams on responsible AI practices."
      },
      "ultimate_goal": {
        "title": "Head of Responsible AI / AI Policy Director",
        "description": "Setting the organization's responsible AI strategy and representing it in external forums."
      }
    }
  },
  {
    "job_title": "AI Trainer",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "Data Labeling & Annotation",
        "description": "Creating high-quality labeled datasets that serve as ground truth for model training."
      },
      {
        "title": "RLHF & Human Feedback",
        "description": "Designing and running human feedback collection workflows to align model behavior."
      },
      {
        "title": "Prompt Engineering for Training",
        "description": "Crafting effective prompts and evaluation criteria to guide and assess model outputs."
      },
      {
        "title": "Data Quality & Governance",
        "description": "Ensuring labeling consistency, annotation quality, and responsible data handling practices."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "AI Trainer",
        "description": "Creating training data and running human feedback programs to improve AI models."
      },
      "next_milestone": {
        "title": "Senior AI Trainer / Data Annotation Lead",
        "description": "Leading annotation programs and designing feedback pipelines for large-scale model training."
      },
      "ultimate_goal": {
        "title": "Head of AI Training / RLHF Program Lead",
        "description": "Owning the human feedback and model alignment strategy for the AI organization."
      }
    }
  },
  {
    "job_title": "Prompt Engineer",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "Advanced Prompt Design",
        "description": "Crafting system and user prompts that reliably steer LLM behavior toward desired outputs."
      },
      {
        "title": "RAG & Context Management",
        "description": "Designing retrieval strategies and context window structures that maximize model accuracy."
      },
      {
        "title": "Model Evaluation",
        "description": "Building evaluation frameworks that measure prompt effectiveness and output quality."
      },
      {
        "title": "Agentic Workflow Design",
        "description": "Designing multi-step AI agent workflows using tool use, chaining, and orchestration patterns."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Prompt Engineer",
        "description": "Designing and optimizing prompts that reliably guide LLMs across diverse tasks."
      },
      "next_milestone": {
        "title": "Senior Prompt Engineer / LLM Developer",
        "description": "Building production RAG systems and agentic AI applications."
      },
      "ultimate_goal": {
        "title": "AI Engineer / Conversational AI Architect",
        "description": "Designing intelligent systems and LLM-powered products at the architectural level."
      }
    }
  },
  {
    "job_title": "LLM Architect",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "Large Language Model Architecture",
        "description": "Designing transformer-based model architectures and selecting the right models for deployment."
      },
      {
        "title": "Fine-Tuning & Alignment",
        "description": "Adapting foundation models through fine-tuning and RLHF for specific domain applications."
      },
      {
        "title": "Inference Optimization",
        "description": "Applying quantization, distillation, and batching techniques to optimize LLM serving costs."
      },
      {
        "title": "Distributed Training Infrastructure",
        "description": "Designing multi-GPU distributed training pipelines for large-scale model development."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "LLM Architect",
        "description": "Designing and optimizing large language model systems for production deployment."
      },
      "next_milestone": {
        "title": "Principal LLM Architect",
        "description": "Defining LLM platform standards and leading model development at scale."
      },
      "ultimate_goal": {
        "title": "Head of AI Research / VP of Foundation Models",
        "description": "Setting the organization's LLM research and deployment strategy."
      }
    }
  },
  {
    "job_title": "Responsible AI Lead",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "AI Risk Management",
        "description": "Identifying and mitigating risks from AI systems including bias, safety, and privacy concerns."
      },
      {
        "title": "AI Governance Frameworks",
        "description": "Designing organizational policies and processes for responsible AI development and oversight."
      },
      {
        "title": "Explainability & Auditability",
        "description": "Implementing interpretability tools and audit trails to make AI decision-making accountable."
      },
      {
        "title": "Regulatory & Compliance Leadership",
        "description": "Aligning AI programs to evolving regulations and representing responsible AI externally."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Responsible AI Lead",
        "description": "Leading the responsible AI program and embedding governance across the AI lifecycle."
      },
      "next_milestone": {
        "title": "Head of AI Governance",
        "description": "Defining enterprise-wide responsible AI frameworks and leading cross-functional programs."
      },
      "ultimate_goal": {
        "title": "Chief AI Ethics Officer",
        "description": "Setting the organization's AI ethics vision and representing it at the executive and regulatory level."
      }
    }
  },
  {
    "job_title": "Natural Language Processing (NLP) Engineer",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "NLP Model Development",
        "description": "Building and fine-tuning transformer-based NLP models for text understanding tasks."
      },
      {
        "title": "Text Processing & Feature Engineering",
        "description": "Applying tokenization, embedding, and linguistic feature extraction to prepare text for models."
      },
      {
        "title": "Semantic Understanding",
        "description": "Designing systems for entity recognition, sentiment analysis, and semantic search."
      },
      {
        "title": "LLM Fine-Tuning & Evaluation",
        "description": "Adapting large language models for domain-specific NLP tasks and measuring their performance."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "NLP Engineer",
        "description": "Building NLP systems and fine-tuning language models for text-based applications."
      },
      "next_milestone": {
        "title": "Senior NLP Engineer",
        "description": "Leading NLP system architecture and contributing to LLM adaptation programs."
      },
      "ultimate_goal": {
        "title": "NLP Architect / AI Research Lead",
        "description": "Defining the NLP platform strategy and leading language AI research."
      }
    }
  },
  {
    "job_title": "NLP Scientist",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "Language Model Research",
        "description": "Investigating novel approaches to language modeling, translation, and dialogue systems."
      },
      {
        "title": "Mathematical NLP Foundations",
        "description": "Applying probability theory, information theory, and linear algebra to language problems."
      },
      {
        "title": "Deep Learning for Language",
        "description": "Designing and training deep neural architectures for complex language understanding tasks."
      },
      {
        "title": "Scientific Publication & Benchmarking",
        "description": "Producing rigorous experimental findings and evaluating against industry benchmarks."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "NLP Scientist",
        "description": "Conducting research into language models, dialogue systems, and multilingual NLP."
      },
      "next_milestone": {
        "title": "Senior NLP Scientist",
        "description": "Leading NLP research directions and publishing in top-tier venues."
      },
      "ultimate_goal": {
        "title": "Principal NLP Researcher / Research Director",
        "description": "Setting the language research agenda and building NLP teams of global impact."
      }
    }
  },
  {
    "job_title": "Computer Vision Engineer",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "Image Processing & Analysis",
        "description": "Applying computer vision techniques to extract meaningful information from images and video."
      },
      {
        "title": "Deep Learning for Vision",
        "description": "Training CNN and transformer-based architectures for classification, detection, and segmentation."
      },
      {
        "title": "Object Detection & Tracking",
        "description": "Building real-time detection and tracking systems for video and sensor data."
      },
      {
        "title": "Vision Model Deployment",
        "description": "Packaging and optimizing computer vision models for edge and cloud inference."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Computer Vision Engineer",
        "description": "Building vision systems that detect, classify, and analyze visual content."
      },
      "next_milestone": {
        "title": "Senior CV Engineer",
        "description": "Leading vision model architecture and scaling deployment pipelines."
      },
      "ultimate_goal": {
        "title": "Computer Vision Architect / AI Research Lead",
        "description": "Defining the vision AI strategy and researching next-generation perception systems."
      }
    }
  },
  {
    "job_title": "Deep Learning Engineer",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "Neural Network Architecture Design",
        "description": "Designing and implementing CNN, RNN, and transformer architectures for complex tasks."
      },
      {
        "title": "GPU Computing & Optimization",
        "description": "Writing GPU-accelerated training code and optimizing model performance using CUDA."
      },
      {
        "title": "Model Regularization & Compression",
        "description": "Applying techniques like dropout, pruning, and quantization to improve model efficiency."
      },
      {
        "title": "Distributed Training",
        "description": "Running large-scale model training across distributed GPU clusters."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Deep Learning Engineer",
        "description": "Developing and training deep neural networks for production AI applications."
      },
      "next_milestone": {
        "title": "Senior Deep Learning Engineer",
        "description": "Leading architecture innovation and scaling training infrastructure."
      },
      "ultimate_goal": {
        "title": "AI Research Scientist / Deep Learning Architect",
        "description": "Advancing state-of-the-art deep learning research and infrastructure."
      }
    }
  },
  {
    "job_title": "Generative AI Engineer",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "Generative Model Development",
        "description": "Building and fine-tuning generative AI models for text, image, and multimodal outputs."
      },
      {
        "title": "LLM Application Engineering",
        "description": "Developing LangChain-based pipelines, RAG systems, and agentic AI workflows."
      },
      {
        "title": "Vector Search & Embedding",
        "description": "Designing vector database architectures and embedding strategies for retrieval systems."
      },
      {
        "title": "AI Content Safety",
        "description": "Implementing guardrails and evaluation mechanisms to prevent harmful or unreliable outputs."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Generative AI Engineer",
        "description": "Building generative AI applications using LLMs, diffusion models, and RAG pipelines."
      },
      "next_milestone": {
        "title": "Senior GenAI Engineer",
        "description": "Designing multi-modal generative systems and leading GenAI platform development."
      },
      "ultimate_goal": {
        "title": "AI Architect / Head of Generative AI",
        "description": "Defining the generative AI platform strategy and leading the GenAI engineering function."
      }
    }
  },
  {
    "job_title": "AI Data Scientist",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "ML Model Development",
        "description": "Building, training, and iterating on machine learning models for business and AI applications."
      },
      {
        "title": "Feature Engineering & Data Prep",
        "description": "Transforming raw data into high-quality features that improve model accuracy."
      },
      {
        "title": "Experiment Tracking & Evaluation",
        "description": "Systematically tracking experiments and evaluating model performance across datasets."
      },
      {
        "title": "AI-Augmented Analytics",
        "description": "Applying LLMs and advanced models to accelerate data analysis and insight generation."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "AI Data Scientist",
        "description": "Developing machine learning and AI models that power data products and insights."
      },
      "next_milestone": {
        "title": "Senior AI Data Scientist",
        "description": "Leading AI modeling projects and contributing to platform and strategy decisions."
      },
      "ultimate_goal": {
        "title": "Head of AI Science / Principal Data Scientist",
        "description": "Setting the AI science direction and leading a team of data scientists."
      }
    }
  },
  {
    "job_title": "AI/ML Engineer",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "ML Pipeline Engineering",
        "description": "Designing end-to-end ML pipelines from data ingestion through model serving."
      },
      {
        "title": "Model Training & Optimization",
        "description": "Training and tuning machine learning models across classical and deep learning paradigms."
      },
      {
        "title": "MLOps & Model Lifecycle",
        "description": "Managing model versioning, registry, and deployment using MLOps platforms."
      },
      {
        "title": "Cloud AI Infrastructure",
        "description": "Leveraging cloud ML platforms to scale training and inference workloads efficiently."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "AI/ML Engineer",
        "description": "Building and operationalizing machine learning models and pipelines."
      },
      "next_milestone": {
        "title": "Senior ML Engineer",
        "description": "Leading ML platform architecture and driving MLOps maturity."
      },
      "ultimate_goal": {
        "title": "ML Architect / Head of Machine Learning",
        "description": "Defining the ML platform strategy and leading the machine learning engineering team."
      }
    }
  },
  {
    "job_title": "Robotics Engineer",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "Robotics Programming & Control",
        "description": "Programming robots using ROS and implementing control systems for precise motion."
      },
      {
        "title": "Computer Vision for Robotics",
        "description": "Applying visual perception techniques to enable robots to understand their environment."
      },
      {
        "title": "Sensor Fusion & SLAM",
        "description": "Combining sensor data for accurate localization and real-time mapping."
      },
      {
        "title": "Machine Learning for Autonomy",
        "description": "Applying RL and imitation learning to enable robots to learn complex physical tasks."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Robotics Engineer",
        "description": "Building intelligent robotic systems that perceive, plan, and act in the physical world."
      },
      "next_milestone": {
        "title": "Senior Robotics Engineer",
        "description": "Leading robot system design and driving autonomy research initiatives."
      },
      "ultimate_goal": {
        "title": "Robotics Architect / Head of Autonomy",
        "description": "Defining the robotics platform strategy and leading autonomous systems development."
      }
    }
  },
  {
    "job_title": "Speech Recognition Engineer",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "Acoustic Modeling",
        "description": "Building models that convert audio signals into phonetic representations for ASR systems."
      },
      {
        "title": "Language Modeling for Speech",
        "description": "Designing language models that improve transcription accuracy and contextual understanding."
      },
      {
        "title": "Signal Processing",
        "description": "Applying digital signal processing techniques to clean and extract features from audio."
      },
      {
        "title": "Speech System Deployment",
        "description": "Packaging and optimizing ASR models for real-time streaming and edge deployment."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Speech Recognition Engineer",
        "description": "Building ASR systems that convert spoken language to text accurately."
      },
      "next_milestone": {
        "title": "Senior Speech Engineer",
        "description": "Leading speech model architecture and multilingual ASR development."
      },
      "ultimate_goal": {
        "title": "Speech AI Architect / Head of Voice AI",
        "description": "Defining the voice AI strategy and leading the speech technology team."
      }
    }
  },
  {
    "job_title": "AI Applications Specialist",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "AI Use Case Discovery",
        "description": "Identifying and scoping practical AI applications that address real user and business needs."
      },
      {
        "title": "LLM Application Integration",
        "description": "Building and deploying LLM-powered workflows using APIs and orchestration frameworks."
      },
      {
        "title": "Stakeholder AI Enablement",
        "description": "Translating AI capabilities into accessible tools and guiding teams in adoption."
      },
      {
        "title": "AI Evaluation & Quality",
        "description": "Assessing AI output quality and iterating on prompts and pipelines to improve reliability."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "AI Applications Specialist",
        "description": "Identifying and building AI-powered workflows and integrations for business use cases."
      },
      "next_milestone": {
        "title": "AI Engineer / Senior AI Specialist",
        "description": "Designing more complex AI architectures and leading implementation programs."
      },
      "ultimate_goal": {
        "title": "AI Solutions Architect",
        "description": "Defining enterprise AI solution architecture and leading AI transformation programs."
      }
    }
  },
  {
    "job_title": "Machine Learning Operations (MLOps) Engineer",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "ML Pipeline Automation",
        "description": "Building CI/CD pipelines for machine learning that automate training, evaluation, and deployment."
      },
      {
        "title": "Model Monitoring & Drift Detection",
        "description": "Continuously monitoring model performance and data distributions in production environments."
      },
      {
        "title": "Feature Store Management",
        "description": "Building and managing feature stores that serve consistent features across training and inference."
      },
      {
        "title": "ML Infrastructure Engineering",
        "description": "Provisioning and managing compute and orchestration infrastructure for ML workloads."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "MLOps Engineer",
        "description": "Automating and operationalizing the full machine learning lifecycle."
      },
      "next_milestone": {
        "title": "Senior MLOps Engineer",
        "description": "Designing the ML platform and establishing MLOps standards across teams."
      },
      "ultimate_goal": {
        "title": "ML Platform Lead / Head of MLOps",
        "description": "Defining the ML infrastructure vision and leading the platform engineering team."
      }
    }
  },
  {
    "job_title": "AI Project Manager",
    "domain": "Product",
    "core_competencies": [
      {
        "title": "AI Delivery Management",
        "description": "Managing AI project delivery with awareness of model development cycles and experimentation."
      },
      {
        "title": "AI Risk & Governance",
        "description": "Identifying and managing risks unique to AI projects including model bias and data quality."
      },
      {
        "title": "Cross-Functional AI Coordination",
        "description": "Aligning data scientists, engineers, and business stakeholders across AI program milestones."
      },
      {
        "title": "Responsible AI Oversight",
        "description": "Ensuring AI projects adhere to responsible development standards and organizational policies."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "AI Project Manager",
        "description": "Managing AI development programs from ideation through production deployment."
      },
      "next_milestone": {
        "title": "Senior AI Program Manager",
        "description": "Leading multi-team AI programs and driving responsible AI governance initiatives."
      },
      "ultimate_goal": {
        "title": "Director of AI Programs",
        "description": "Overseeing the organization's AI initiative portfolio and delivery excellence."
      }
    }
  },
  {
    "job_title": "AI Business Analyst",
    "domain": "Product",
    "core_competencies": [
      {
        "title": "AI Requirements Analysis",
        "description": "Translating business problems into well-defined requirements for AI solution development."
      },
      {
        "title": "AI ROI & Use Case Assessment",
        "description": "Evaluating AI opportunities through business case analysis and feasibility assessment."
      },
      {
        "title": "Process Automation Mapping",
        "description": "Identifying automation opportunities where AI can replace or augment manual workflows."
      },
      {
        "title": "Stakeholder Alignment",
        "description": "Communicating AI capabilities and limitations clearly to business and executive audiences."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "AI Business Analyst",
        "description": "Analyzing business needs and translating them into AI solution requirements."
      },
      "next_milestone": {
        "title": "Senior AI BA / AI Product Manager",
        "description": "Owning AI product discovery and leading business case development for strategic AI initiatives."
      },
      "ultimate_goal": {
        "title": "Head of AI Strategy / AI Product Director",
        "description": "Defining the AI product strategy and managing the AI business analysis function."
      }
    }
  },
  {
    "job_title": "Conversational AI Architect",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "Dialogue System Design",
        "description": "Architecting multi-turn conversational systems with robust intent handling and context management."
      },
      {
        "title": "LLM-Powered Conversation",
        "description": "Integrating large language models into conversational products using RAG and prompt chaining."
      },
      {
        "title": "Voice & Omnichannel Integration",
        "description": "Designing conversational experiences across voice, chat, and messaging channels."
      },
      {
        "title": "Conversation Evaluation",
        "description": "Measuring conversational system quality through user testing, metrics, and automated evaluation."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Conversational AI Architect",
        "description": "Designing and building intelligent conversational systems powered by NLP and LLMs."
      },
      "next_milestone": {
        "title": "Principal Conversational AI Architect",
        "description": "Defining conversational AI platform standards and leading multi-channel implementations."
      },
      "ultimate_goal": {
        "title": "Head of Conversational AI",
        "description": "Leading the conversational AI strategy and building the voice and chat AI engineering team."
      }
    }
  },
  {
    "job_title": "Machine Learning Scientist",
    "domain": "AI/ML",
    "core_competencies": [
      {
        "title": "ML Research & Experimentation",
        "description": "Designing and running rigorous ML experiments to advance model performance and theory."
      },
      {
        "title": "Statistical Learning Theory",
        "description": "Applying mathematical foundations to understand model generalization and optimization behavior."
      },
      {
        "title": "Novel Algorithm Development",
        "description": "Inventing and testing new learning algorithms that outperform existing approaches."
      },
      {
        "title": "Scientific Communication",
        "description": "Documenting and publishing research findings in ways that advance the broader ML community."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Machine Learning Scientist",
        "description": "Conducting research and developing novel ML algorithms and methods."
      },
      "next_milestone": {
        "title": "Senior ML Scientist",
        "description": "Leading independent research programs and influencing product ML architecture."
      },
      "ultimate_goal": {
        "title": "Principal Scientist / ML Research Director",
        "description": "Setting the ML research direction and leading a team of scientists at the lab or organization level."
      }
    }
  },
  {
    "job_title": "Scientific Programmer",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "Numerical & Computational Methods",
        "description": "Implementing algorithms for simulation, optimization, and numerical analysis."
      },
      {
        "title": "High-Performance Computing",
        "description": "Writing parallel and GPU-accelerated code for computationally intensive scientific workloads."
      },
      {
        "title": "Scientific Software Engineering",
        "description": "Building reproducible, well-tested research software using engineering best practices."
      },
      {
        "title": "Statistical Analysis & Modeling",
        "description": "Applying statistical methods to analyze experimental data and validate scientific models."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Scientific Programmer",
        "description": "Developing software for scientific simulation, data analysis, and research automation."
      },
      "next_milestone": {
        "title": "Senior Scientific Programmer",
        "description": "Leading research software development and designing HPC pipeline architecture."
      },
      "ultimate_goal": {
        "title": "Research Software Architect",
        "description": "Defining the computational infrastructure strategy for research programs."
      }
    }
  },
  {
    "job_title": "Lotus Notes Developer",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "Lotus Notes Application Development",
        "description": "Building and maintaining business applications on the IBM Domino platform."
      },
      {
        "title": "Workflow & Document Automation",
        "description": "Designing automated workflows and document management solutions within Notes."
      },
      {
        "title": "Legacy Migration Planning",
        "description": "Assessing Lotus Notes applications and planning migration to modern cloud platforms."
      },
      {
        "title": "Enterprise Integration",
        "description": "Connecting Domino applications to external systems through REST APIs and directory services."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Lotus Notes Developer",
        "description": "Building and maintaining business applications on IBM Domino."
      },
      "next_milestone": {
        "title": "Modern Application Developer",
        "description": "Transitioning to modern web or cloud-native application development frameworks."
      },
      "ultimate_goal": {
        "title": "Enterprise Application Architect",
        "description": "Designing and leading enterprise application modernization programs."
      }
    }
  },
  {
    "job_title": "Software Technician",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Software Installation & Deployment",
        "description": "Installing, configuring, and maintaining software applications across end-user devices."
      },
      {
        "title": "OS Troubleshooting",
        "description": "Diagnosing and resolving operating system issues on Windows and Linux platforms."
      },
      {
        "title": "Scripting for Automation",
        "description": "Using scripting tools to automate common software deployment and maintenance tasks."
      },
      {
        "title": "User Support",
        "description": "Supporting end users with software-related issues through ticketing and direct assistance."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Software Technician",
        "description": "Installing, configuring, and supporting software applications for the organization."
      },
      "next_milestone": {
        "title": "IT Support Specialist",
        "description": "Taking on broader hardware, network, and system administration responsibilities."
      },
      "ultimate_goal": {
        "title": "Systems Administrator",
        "description": "Managing and maintaining organizational IT infrastructure independently."
      }
    }
  },
  {
    "job_title": "Security Developer",
    "domain": "Cybersecurity",
    "core_competencies": [
      {
        "title": "Secure Coding Practices",
        "description": "Writing software with security-first principles and applying secure SDLC throughout development."
      },
      {
        "title": "Application Vulnerability Testing",
        "description": "Identifying and exploiting vulnerabilities in applications through code review and DAST."
      },
      {
        "title": "Cryptographic Implementation",
        "description": "Implementing encryption, hashing, and authentication mechanisms in software systems."
      },
      {
        "title": "DevSecOps Integration",
        "description": "Embedding automated security checks into CI/CD pipelines for continuous security assurance."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Security Developer",
        "description": "Building security-focused software and integrating security into the development process."
      },
      "next_milestone": {
        "title": "Senior Security Developer / AppSec Engineer",
        "description": "Designing secure architecture and leading DevSecOps implementation programs."
      },
      "ultimate_goal": {
        "title": "Application Security Architect",
        "description": "Defining secure development standards and application security strategy at enterprise scale."
      }
    }
  },
  {
    "job_title": "Backend Java Developer",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "Spring Boot Microservices",
        "description": "Building scalable REST APIs and microservices using Spring Boot and related frameworks."
      },
      {
        "title": "Enterprise Integration Patterns",
        "description": "Designing robust service integrations using messaging, event streaming, and APIs."
      },
      {
        "title": "Database Layer Engineering",
        "description": "Implementing ORM-based data access and writing efficient SQL for backend services."
      },
      {
        "title": "Test-Driven Development",
        "description": "Writing comprehensive tests to ensure backend reliability and prevent regressions."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Backend Java Developer",
        "description": "Building enterprise backend services and APIs using Java and Spring Boot."
      },
      "next_milestone": {
        "title": "Senior Java Engineer",
        "description": "Leading microservices architecture decisions and improving team development standards."
      },
      "ultimate_goal": {
        "title": "Java Architect / Technical Lead",
        "description": "Defining backend platform standards and guiding large Java engineering teams."
      }
    }
  },
  {
    "job_title": "Release Specialist",
    "domain": "DevOps",
    "core_competencies": [
      {
        "title": "Release Planning & Scheduling",
        "description": "Coordinating release windows and managing deployment schedules across engineering teams."
      },
      {
        "title": "Change Management",
        "description": "Following change advisory board processes and ensuring releases meet compliance requirements."
      },
      {
        "title": "Pipeline & Artifact Management",
        "description": "Maintaining build pipelines and artifact repositories to support clean release processes."
      },
      {
        "title": "Rollback & Hotfix Management",
        "description": "Executing rollback procedures and managing hotfix deployments with minimal disruption."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Release Specialist",
        "description": "Coordinating and executing software releases across engineering and operations teams."
      },
      "next_milestone": {
        "title": "Senior Release Engineer",
        "description": "Designing progressive delivery pipelines and leading release governance programs."
      },
      "ultimate_goal": {
        "title": "Platform Engineer / DevOps Lead",
        "description": "Owning the delivery platform and defining release strategy organization-wide."
      }
    }
  },
  {
    "job_title": "Automation Application Engineer",
    "domain": "DevOps",
    "core_competencies": [
      {
        "title": "Test & Process Automation",
        "description": "Building automation frameworks that replace manual testing and operational processes."
      },
      {
        "title": "CI/CD Integration",
        "description": "Embedding automated tests and workflows into delivery pipelines for continuous quality."
      },
      {
        "title": "Infrastructure Automation",
        "description": "Using Ansible and similar tools to automate provisioning and configuration management."
      },
      {
        "title": "Scripting & Workflow Orchestration",
        "description": "Writing scripts and designing orchestration workflows that coordinate complex automated processes."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Automation Engineer",
        "description": "Building automation solutions that eliminate manual testing and operational overhead."
      },
      "next_milestone": {
        "title": "Senior Automation Engineer",
        "description": "Designing enterprise automation frameworks and leading RPA and DevOps automation programs."
      },
      "ultimate_goal": {
        "title": "Platform Engineer / Head of Automation",
        "description": "Defining the automation strategy and building self-service automation platforms."
      }
    }
  },
  {
    "job_title": "Object Oriented Programmer",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "Object-Oriented Design",
        "description": "Applying SOLID principles, design patterns, and encapsulation to write clean, modular code."
      },
      {
        "title": "Multi-Language Proficiency",
        "description": "Writing production software across Java, C++, Python, and C# as needed."
      },
      {
        "title": "Software Architecture Fundamentals",
        "description": "Structuring software using layered architecture, MVC, and clean code principles."
      },
      {
        "title": "Testing & Code Quality",
        "description": "Ensuring code reliability through unit testing, peer review, and static analysis."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "OOP Developer",
        "description": "Writing production software using object-oriented design across multiple languages."
      },
      "next_milestone": {
        "title": "Senior Software Engineer",
        "description": "Leading system design and setting coding standards for the team."
      },
      "ultimate_goal": {
        "title": "Software Architect",
        "description": "Designing large-scale software systems and defining architectural standards."
      }
    }
  },
  {
    "job_title": "Systems Programmer",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "Low-Level Systems Programming",
        "description": "Writing C and C++ code that interacts directly with hardware and operating system internals."
      },
      {
        "title": "Memory & Resource Management",
        "description": "Managing memory allocation, pointers, and resource lifecycles in performance-critical software."
      },
      {
        "title": "Operating System Internals",
        "description": "Understanding kernel, process scheduling, IPC, and device driver concepts."
      },
      {
        "title": "Debugging & Performance Profiling",
        "description": "Using low-level tools to identify and resolve memory leaks, crashes, and bottlenecks."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Systems Programmer",
        "description": "Writing low-level systems software that interfaces with hardware and operating systems."
      },
      "next_milestone": {
        "title": "Senior Systems Engineer",
        "description": "Leading kernel-level development and driving systems architecture decisions."
      },
      "ultimate_goal": {
        "title": "Systems Architect",
        "description": "Defining the low-level software architecture for embedded or platform-level systems."
      }
    }
  },
  {
    "job_title": "Windows Software Engineer",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "Windows Application Development",
        "description": "Building desktop and enterprise applications using Windows-native APIs and frameworks."
      },
      {
        "title": ".NET Platform Engineering",
        "description": "Developing robust applications using the .NET ecosystem including C# and ASP.NET."
      },
      {
        "title": "Windows Services & Automation",
        "description": "Building background services, scheduled tasks, and PowerShell automation for Windows."
      },
      {
        "title": "Azure Integration",
        "description": "Connecting Windows applications to Azure cloud services for modern deployment and scaling."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Windows Software Engineer",
        "description": "Building Windows-native and .NET applications for enterprise environments."
      },
      "next_milestone": {
        "title": "Senior .NET Engineer",
        "description": "Leading .NET platform architecture and cloud integration initiatives."
      },
      "ultimate_goal": {
        "title": ".NET Architect / Windows Platform Lead",
        "description": "Defining the Windows software platform standards and leading the engineering team."
      }
    }
  },
  {
    "job_title": "Client Server Programmer",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "Client-Server Architecture",
        "description": "Designing distributed systems that communicate reliably between client and server components."
      },
      {
        "title": "Network Programming",
        "description": "Implementing socket-based and protocol-level communication for networked applications."
      },
      {
        "title": "Concurrency & Thread Management",
        "description": "Writing multi-threaded code that handles concurrent connections and requests safely."
      },
      {
        "title": "Protocol Design & API Development",
        "description": "Designing communication protocols and REST APIs that govern client-server interactions."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Client Server Programmer",
        "description": "Building distributed client-server applications with reliable network communication."
      },
      "next_milestone": {
        "title": "Senior Backend Engineer",
        "description": "Designing distributed service architectures and leading backend engineering teams."
      },
      "ultimate_goal": {
        "title": "Distributed Systems Architect",
        "description": "Defining the architecture for large-scale distributed systems and network-connected services."
      }
    }
  },
  {
    "job_title": "Engineering Programmer",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "Engineering Simulation",
        "description": "Developing software that simulates physical systems using numerical and computational methods."
      },
      {
        "title": "Parallel & HPC Computing",
        "description": "Writing parallel code for multi-core and GPU-accelerated engineering computation."
      },
      {
        "title": "Mathematical Modeling in Code",
        "description": "Translating engineering equations and physical models into accurate computational implementations."
      },
      {
        "title": "Scientific Software Engineering",
        "description": "Applying software engineering practices to build reliable, reproducible engineering tools."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Engineering Programmer",
        "description": "Developing simulation and computational tools for engineering applications."
      },
      "next_milestone": {
        "title": "Senior Engineering Programmer",
        "description": "Leading simulation software architecture and driving HPC platform decisions."
      },
      "ultimate_goal": {
        "title": "Computational Engineering Architect",
        "description": "Defining the simulation and digital twin platform strategy for engineering teams."
      }
    }
  },
  {
    "job_title": "Analytic Programmer",
    "domain": "Data",
    "core_competencies": [
      {
        "title": "Statistical Programming",
        "description": "Writing analytical code in R, Python, and SAS to perform statistical analysis and modeling."
      },
      {
        "title": "Data Transformation & ETL",
        "description": "Building pipelines that clean, transform, and prepare data for analysis and reporting."
      },
      {
        "title": "Predictive Modeling",
        "description": "Developing regression, classification, and forecasting models to generate data-driven insights."
      },
      {
        "title": "Data Visualization & Reporting",
        "description": "Communicating analytical findings through charts, dashboards, and written reports."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Analytic Programmer",
        "description": "Writing statistical code and building analytical pipelines to generate business insights."
      },
      "next_milestone": {
        "title": "Senior Data Analyst / Data Scientist",
        "description": "Leading analytical projects and developing advanced predictive models."
      },
      "ultimate_goal": {
        "title": "Analytics Manager / Principal Data Scientist",
        "description": "Managing analytical teams and defining the data science methodology."
      }
    }
  },
  {
    "job_title": "ASP.NET Developer",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "ASP.NET Web Development",
        "description": "Building web applications and REST APIs using the ASP.NET Core framework."
      },
      {
        "title": "MVC & Clean Architecture",
        "description": "Structuring .NET web applications using MVC patterns and dependency injection."
      },
      {
        "title": "Database Integration",
        "description": "Connecting .NET applications to SQL databases through Entity Framework and Dapper."
      },
      {
        "title": "Authentication & Authorization",
        "description": "Implementing secure login, token-based auth, and role-based access in web applications."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "ASP.NET Developer",
        "description": "Building web applications and APIs using the .NET framework."
      },
      "next_milestone": {
        "title": "Senior .NET Engineer",
        "description": "Leading .NET architecture and cloud-native modernization initiatives."
      },
      "ultimate_goal": {
        "title": ".NET Architect / Engineering Lead",
        "description": "Defining .NET platform strategy and mentoring engineering teams at scale."
      }
    }
  },
  {
    "job_title": "Linux System Administrator",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Linux Server Administration",
        "description": "Installing, configuring, and maintaining Linux servers for production workloads."
      },
      {
        "title": "System Performance Tuning",
        "description": "Optimizing Linux kernel settings, processes, and storage for maximum system performance."
      },
      {
        "title": "Automation & Scripting",
        "description": "Writing Bash and Python scripts to automate routine administration and monitoring tasks."
      },
      {
        "title": "Security Hardening",
        "description": "Applying security baselines, access controls, and patch management to Linux environments."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Linux System Administrator",
        "description": "Administering Linux servers and ensuring system availability and performance."
      },
      "next_milestone": {
        "title": "Senior Linux Engineer",
        "description": "Designing Linux infrastructure at scale and driving automation adoption."
      },
      "ultimate_goal": {
        "title": "Infrastructure Architect / Platform Engineer",
        "description": "Defining the Linux platform and cloud infrastructure strategy for the organization."
      }
    }
  },
  {
    "job_title": "Unix Administrator",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Unix System Administration",
        "description": "Managing Unix and POSIX-compliant systems including Solaris and AIX environments."
      },
      {
        "title": "Shell Scripting & Automation",
        "description": "Writing shell scripts to automate system maintenance, monitoring, and operations."
      },
      {
        "title": "File System & Process Management",
        "description": "Administering file systems, daemons, and process scheduling in Unix environments."
      },
      {
        "title": "Backup & Recovery",
        "description": "Implementing backup schedules and recovery procedures for Unix-based production systems."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Unix Administrator",
        "description": "Managing Unix-based infrastructure and ensuring system reliability."
      },
      "next_milestone": {
        "title": "Senior Unix / Linux Engineer",
        "description": "Leading Unix modernization and containerization programs."
      },
      "ultimate_goal": {
        "title": "Infrastructure Architect",
        "description": "Designing infrastructure strategy including legacy Unix modernization roadmaps."
      }
    }
  },
  {
    "job_title": "AIX Administrator",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "AIX Platform Administration",
        "description": "Managing IBM AIX systems including LPARs, VIO servers, and Power Systems hardware."
      },
      {
        "title": "Storage & File System Management",
        "description": "Administering LVM, JFS2 file systems, and SAN storage in AIX environments."
      },
      {
        "title": "High Availability Clustering",
        "description": "Configuring and maintaining HACMP clusters for AIX production systems."
      },
      {
        "title": "Performance & Capacity Management",
        "description": "Monitoring and tuning AIX performance to optimize enterprise workload throughput."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "AIX Administrator",
        "description": "Managing IBM AIX systems and IBM Power infrastructure."
      },
      "next_milestone": {
        "title": "Senior AIX / Unix Engineer",
        "description": "Leading AIX-to-Linux migrations and hybrid cloud IBM initiatives."
      },
      "ultimate_goal": {
        "title": "Infrastructure Architect",
        "description": "Designing legacy modernization strategies and enterprise infrastructure roadmaps."
      }
    }
  },
  {
    "job_title": "Financial Systems Administrator",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "ERP & Financial Platform Management",
        "description": "Administering SAP and Oracle EBS systems that support financial operations."
      },
      {
        "title": "Financial Compliance & Controls",
        "description": "Ensuring systems meet SOX, audit, and financial reporting compliance requirements."
      },
      {
        "title": "System Upgrades & Patching",
        "description": "Managing ERP upgrades, patches, and migrations with minimal financial process disruption."
      },
      {
        "title": "Backup & Disaster Recovery",
        "description": "Implementing recovery strategies to protect critical financial systems and data."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Financial Systems Administrator",
        "description": "Administering ERP platforms that support financial reporting and operations."
      },
      "next_milestone": {
        "title": "Senior ERP Administrator / Functional Consultant",
        "description": "Leading ERP customization and cloud migration projects."
      },
      "ultimate_goal": {
        "title": "ERP Architect / Financial Systems Director",
        "description": "Defining the enterprise ERP strategy and financial systems roadmap."
      }
    }
  },
  {
    "job_title": "Mainframe Systems Engineer",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "z/OS Platform Engineering",
        "description": "Managing and maintaining IBM z/OS systems for enterprise batch and transaction workloads."
      },
      {
        "title": "COBOL & Mainframe Programming",
        "description": "Developing and maintaining COBOL programs and JCL jobs for mainframe applications."
      },
      {
        "title": "Mainframe Security & Compliance",
        "description": "Implementing RACF controls and ensuring mainframe environments meet audit requirements."
      },
      {
        "title": "Legacy Modernization",
        "description": "Planning and executing mainframe API modernization and hybrid cloud integration strategies."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Mainframe Systems Engineer",
        "description": "Managing and developing IBM z/OS mainframe systems for enterprise operations."
      },
      "next_milestone": {
        "title": "Senior Mainframe Engineer",
        "description": "Leading mainframe modernization initiatives and hybrid cloud integration programs."
      },
      "ultimate_goal": {
        "title": "Mainframe Architect / Infrastructure Director",
        "description": "Defining the mainframe modernization strategy and enterprise compute roadmap."
      }
    }
  },
  {
    "job_title": "Siebel Administrator",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Siebel CRM Administration",
        "description": "Managing Siebel CRM environments including configuration, performance, and user management."
      },
      {
        "title": "Database & Performance Tuning",
        "description": "Optimizing Siebel application and database performance for large user populations."
      },
      {
        "title": "Workflow & EIM Management",
        "description": "Configuring Siebel workflows and managing data migration using Enterprise Integration Manager."
      },
      {
        "title": "CRM Modernization Planning",
        "description": "Assessing migration paths from Siebel to modern CRM platforms such as Salesforce or Oracle CX."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Siebel Administrator",
        "description": "Administering and maintaining Siebel CRM environments for enterprise users."
      },
      "next_milestone": {
        "title": "Senior CRM Engineer / Siebel Developer",
        "description": "Leading Siebel customization and CRM migration planning projects."
      },
      "ultimate_goal": {
        "title": "CRM Architect",
        "description": "Designing enterprise CRM strategy including modernization from legacy platforms."
      }
    }
  },
  {
    "job_title": "Business Systems Manager",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Business Systems Strategy",
        "description": "Overseeing enterprise business systems and aligning technology capabilities to business goals."
      },
      {
        "title": "ERP & Platform Oversight",
        "description": "Managing ERP systems and business platforms across their full lifecycle."
      },
      {
        "title": "Vendor & Contract Management",
        "description": "Negotiating and managing contracts with software vendors and system integrators."
      },
      {
        "title": "Process Re-Engineering",
        "description": "Identifying and driving improvements to business processes enabled by system changes."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Business Systems Manager",
        "description": "Managing enterprise business platforms and driving system-enabled process improvements."
      },
      "next_milestone": {
        "title": "Senior IT Manager / Enterprise Systems Director",
        "description": "Leading large-scale ERP programs and enterprise digital transformation."
      },
      "ultimate_goal": {
        "title": "CIO / VP of Enterprise Systems",
        "description": "Setting the enterprise applications strategy and leading the IT organization."
      }
    }
  },
  {
    "job_title": "Backup Administrator",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Backup Platform Management",
        "description": "Administering enterprise backup solutions including Veeam and Commvault environments."
      },
      {
        "title": "Data Retention & Policy",
        "description": "Designing and enforcing data retention policies that meet compliance and business requirements."
      },
      {
        "title": "Recovery Testing & Validation",
        "description": "Regularly testing backup recovery to verify data integrity and meet RTO targets."
      },
      {
        "title": "Backup Automation & Scripting",
        "description": "Automating backup schedules, alerts, and reporting through scripting and platform tooling."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Backup Administrator",
        "description": "Managing enterprise backup and recovery infrastructure to protect critical data."
      },
      "next_milestone": {
        "title": "Senior Backup & Recovery Engineer",
        "description": "Designing backup architectures and leading disaster recovery testing programs."
      },
      "ultimate_goal": {
        "title": "Data Protection Architect",
        "description": "Defining the enterprise data protection and business continuity strategy."
      }
    }
  },
  {
    "job_title": "Storage Consultant",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Enterprise Storage Architecture",
        "description": "Designing SAN, NAS, and all-flash storage solutions for demanding enterprise workloads."
      },
      {
        "title": "Vendor & Solution Assessment",
        "description": "Evaluating storage technologies from NetApp, EMC, and Pure Storage to guide client decisions."
      },
      {
        "title": "Capacity Planning & Cost Analysis",
        "description": "Modeling storage growth and presenting cost-effective infrastructure investment cases."
      },
      {
        "title": "Cloud Storage Strategy",
        "description": "Advising on cloud storage adoption and hybrid storage architectures."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Storage Consultant",
        "description": "Advising clients on storage architecture, vendor selection, and data management strategy."
      },
      "next_milestone": {
        "title": "Senior Storage Architect",
        "description": "Leading enterprise storage design engagements and cloud storage transformation projects."
      },
      "ultimate_goal": {
        "title": "Infrastructure Director / Data Storage Principal",
        "description": "Setting the storage and data infrastructure strategy for large enterprise clients."
      }
    }
  },
  {
    "job_title": "Software Architect",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "System & Solution Architecture",
        "description": "Designing scalable, maintainable software architectures that align to business needs."
      },
      {
        "title": "Microservices & Domain Design",
        "description": "Applying domain-driven design and event-driven architecture to complex software systems."
      },
      {
        "title": "Technology Selection",
        "description": "Evaluating and recommending frameworks, platforms, and patterns for long-term system health."
      },
      {
        "title": "Engineering Leadership",
        "description": "Guiding development teams through architectural decisions and mentoring senior engineers."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Software Architect",
        "description": "Designing software systems and guiding engineering teams through complex architecture decisions."
      },
      "next_milestone": {
        "title": "Principal Architect",
        "description": "Setting architecture standards across multiple products and teams."
      },
      "ultimate_goal": {
        "title": "CTO / Head of Engineering",
        "description": "Defining the technology vision and leading all engineering functions of the organization."
      }
    }
  },
  {
    "job_title": "Technical Lead",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "Technical Direction",
        "description": "Guiding engineering teams through design decisions and setting coding and architecture standards."
      },
      {
        "title": "Code Review & Quality",
        "description": "Maintaining code quality through structured review processes and quality gate enforcement."
      },
      {
        "title": "Cross-Team Collaboration",
        "description": "Aligning with product, design, and other engineering teams to deliver complex features."
      },
      {
        "title": "Mentorship & Engineering Culture",
        "description": "Growing junior and mid-level engineers through mentorship, pairing, and technical leadership."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Technical Lead",
        "description": "Leading engineering delivery and setting technical standards for the team."
      },
      "next_milestone": {
        "title": "Principal Engineer / Staff Engineer",
        "description": "Setting technical direction across multiple teams and driving platform-level decisions."
      },
      "ultimate_goal": {
        "title": "Engineering Director / CTO",
        "description": "Defining engineering strategy and leading large engineering organizations."
      }
    }
  },
  {
    "job_title": "Data Center Engineer",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Data Center Operations",
        "description": "Managing physical infrastructure including racks, cabling, power, and cooling systems."
      },
      {
        "title": "Hardware Deployment & Maintenance",
        "description": "Deploying, configuring, and maintaining servers and networking equipment in the data center."
      },
      {
        "title": "Virtualization & Compute Management",
        "description": "Managing VMware environments and compute resources in the data center estate."
      },
      {
        "title": "DCIM & Capacity Management",
        "description": "Using data center management tools to track assets, capacity, and environmental health."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Data Center Engineer",
        "description": "Managing physical and virtual infrastructure within data center environments."
      },
      "next_milestone": {
        "title": "Senior Data Center Engineer",
        "description": "Leading data center design projects and driving automation of data center operations."
      },
      "ultimate_goal": {
        "title": "Data Center Architect / Infrastructure Director",
        "description": "Defining the data center strategy including edge, co-location, and cloud migration."
      }
    }
  },
  {
    "job_title": "Data Modeler",
    "domain": "Data",
    "core_competencies": [
      {
        "title": "Logical & Physical Data Modeling",
        "description": "Designing both conceptual data models and optimized physical schemas for databases."
      },
      {
        "title": "Dimensional Modeling",
        "description": "Creating star and snowflake schemas that power fast, reliable business intelligence reporting."
      },
      {
        "title": "Data Governance & Lineage",
        "description": "Documenting data flows, ownership, and lineage to support governance and compliance."
      },
      {
        "title": "Master Data Management",
        "description": "Designing MDM frameworks that ensure consistent, trusted master data across systems."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Data Modeler",
        "description": "Designing and maintaining data models for databases and analytics platforms."
      },
      "next_milestone": {
        "title": "Senior Data Modeler",
        "description": "Leading enterprise data modeling efforts and defining data standards."
      },
      "ultimate_goal": {
        "title": "Data Architect",
        "description": "Defining the enterprise data model and information architecture strategy."
      }
    }
  },
  {
    "job_title": "Data Warehouse Architect",
    "domain": "Data",
    "core_competencies": [
      {
        "title": "Data Warehouse Design",
        "description": "Architecting scalable data warehouses using star schema, data vault, and SCD patterns."
      },
      {
        "title": "Cloud DWH Platform Strategy",
        "description": "Selecting and designing cloud warehousing solutions on Snowflake, Redshift, or BigQuery."
      },
      {
        "title": "ELT Transformation Architecture",
        "description": "Designing dbt-based transformation layers that serve both analytics and operational reporting."
      },
      {
        "title": "Performance & Cost Optimization",
        "description": "Tuning warehouse configurations to balance query performance with infrastructure cost."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Data Warehouse Architect",
        "description": "Designing and optimizing enterprise data warehouse architecture and pipelines."
      },
      "next_milestone": {
        "title": "Principal Data Architect",
        "description": "Setting data platform standards and leading lakehouse transformation programs."
      },
      "ultimate_goal": {
        "title": "Chief Data Architect / VP of Data",
        "description": "Defining enterprise data strategy and leading the data engineering organization."
      }
    }
  },
  {
    "job_title": "Database Analyst",
    "domain": "Data",
    "core_competencies": [
      {
        "title": "Database Query Optimization",
        "description": "Analyzing and tuning SQL queries for performance across relational database systems."
      },
      {
        "title": "Data Analysis & Reporting",
        "description": "Extracting and analyzing data to produce reports and support business decisions."
      },
      {
        "title": "Schema & Index Design",
        "description": "Designing efficient database schemas and indexing strategies for fast data retrieval."
      },
      {
        "title": "Backup & Data Integrity",
        "description": "Maintaining database backups and validating data integrity across production systems."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Database Analyst",
        "description": "Analyzing database systems and supporting data reporting and quality needs."
      },
      "next_milestone": {
        "title": "Senior DBA",
        "description": "Owning database performance management and leading migration projects."
      },
      "ultimate_goal": {
        "title": "Database Architect",
        "description": "Designing enterprise-wide database strategy and data platform architecture."
      }
    }
  },
  {
    "job_title": "Data Communications Specialist",
    "domain": "Networking",
    "core_competencies": [
      {
        "title": "WAN & Data Link Engineering",
        "description": "Designing and managing wide-area network circuits and data communication infrastructure."
      },
      {
        "title": "Traffic Management & QoS",
        "description": "Applying QoS policies and traffic shaping to optimize data flows across the network."
      },
      {
        "title": "Network Protocol Expertise",
        "description": "Working with BGP, MPLS, and SD-WAN to deliver reliable and optimized WAN connectivity."
      },
      {
        "title": "Network Monitoring & Analytics",
        "description": "Using flow analysis and performance tools to maintain WAN visibility and reliability."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Data Communications Specialist",
        "description": "Managing WAN and data communication infrastructure for the organization."
      },
      "next_milestone": {
        "title": "Senior Network Engineer",
        "description": "Leading WAN architecture and SD-WAN transformation projects."
      },
      "ultimate_goal": {
        "title": "Network Architect",
        "description": "Designing enterprise data communications strategy and WAN infrastructure."
      }
    }
  },
  {
    "job_title": "Database Manager",
    "domain": "Data",
    "core_competencies": [
      {
        "title": "Database Operations Management",
        "description": "Overseeing the health, availability, and performance of the organization's database estate."
      },
      {
        "title": "Data Governance & Compliance",
        "description": "Ensuring database operations meet regulatory, audit, and security requirements."
      },
      {
        "title": "Team & Vendor Leadership",
        "description": "Managing DBA teams and vendor relationships to maintain service levels."
      },
      {
        "title": "Capacity & Lifecycle Planning",
        "description": "Planning database growth, upgrades, and technology transitions across the portfolio."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Database Manager",
        "description": "Managing database operations, teams, and governance across the organization."
      },
      "next_milestone": {
        "title": "Senior Database Manager / Data Platform Director",
        "description": "Leading enterprise data platform initiatives and cloud database transformation."
      },
      "ultimate_goal": {
        "title": "Chief Data Officer / VP of Data",
        "description": "Owning the enterprise data strategy and leading all data management functions."
      }
    }
  },
  {
    "job_title": "Desktop Support Manager",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Support Team Leadership",
        "description": "Managing and developing a desktop support team to deliver excellent end-user service."
      },
      {
        "title": "SLA & Service Governance",
        "description": "Defining and enforcing service level agreements for all desktop support interactions."
      },
      {
        "title": "Endpoint & Asset Management",
        "description": "Overseeing device lifecycle, asset tracking, and endpoint management programs."
      },
      {
        "title": "Vendor & Budget Management",
        "description": "Managing support tool vendors and controlling the desktop support budget effectively."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Desktop Support Manager",
        "description": "Leading the desktop support team and managing end-user technology services."
      },
      "next_milestone": {
        "title": "IT Operations Manager",
        "description": "Overseeing broader IT support functions including network and infrastructure support."
      },
      "ultimate_goal": {
        "title": "Director of IT Services",
        "description": "Setting the IT service delivery strategy and leading the full IT support organization."
      }
    }
  },
  {
    "job_title": "Information Architect",
    "domain": "Design",
    "core_competencies": [
      {
        "title": "Information Architecture Design",
        "description": "Designing the structure, navigation, and taxonomy of digital products for findability."
      },
      {
        "title": "Content Strategy",
        "description": "Defining how content is organized, labeled, and surfaced to serve user needs."
      },
      {
        "title": "User Research for Structure",
        "description": "Using card sorting, tree testing, and user studies to validate IA decisions."
      },
      {
        "title": "Accessibility & Metadata Strategy",
        "description": "Ensuring information structures meet accessibility standards and support search optimization."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Information Architect",
        "description": "Designing the structural foundation of digital products for clarity and findability."
      },
      "next_milestone": {
        "title": "Senior Information Architect",
        "description": "Leading IA strategy for complex, multi-channel digital experiences."
      },
      "ultimate_goal": {
        "title": "Head of UX / Design Director",
        "description": "Owning the end-to-end design and information strategy for the organization's digital products."
      }
    }
  },
  {
    "job_title": "Quality Assurance Manager",
    "domain": "Software Development",
    "core_competencies": [
      {
        "title": "QA Strategy & Governance",
        "description": "Defining the quality assurance strategy and governance framework across engineering teams."
      },
      {
        "title": "Test Automation Leadership",
        "description": "Building and leading automation engineering functions that scale quality across the organization."
      },
      {
        "title": "Quality Metrics & Reporting",
        "description": "Establishing KPIs and dashboards that provide visibility into software quality health."
      },
      {
        "title": "Risk-Based Testing",
        "description": "Prioritizing test coverage based on business risk to maximize quality impact efficiently."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "QA Manager",
        "description": "Managing quality assurance teams and defining quality standards for software delivery."
      },
      "next_milestone": {
        "title": "Director of Quality Engineering",
        "description": "Owning quality strategy across multiple product lines and engineering organizations."
      },
      "ultimate_goal": {
        "title": "VP of Engineering / Head of Quality",
        "description": "Setting the engineering quality culture and embedding continuous quality across the organization."
      }
    }
  },
  {
    "job_title": "Sales Support Engineer",
    "domain": "Product",
    "core_competencies": [
      {
        "title": "Technical Sales Support",
        "description": "Providing technical expertise during the sales process to support deal qualification and closure."
      },
      {
        "title": "Solution Demonstration",
        "description": "Building and delivering compelling product demonstrations tailored to prospect needs."
      },
      {
        "title": "Proof of Concept Execution",
        "description": "Running technical POCs that validate solution fit and accelerate purchase decisions."
      },
      {
        "title": "RFP & Competitive Response",
        "description": "Writing technical responses to RFPs and articulating competitive differentiation clearly."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Sales Support Engineer",
        "description": "Providing technical support to the sales team during the pre-sales process."
      },
      "next_milestone": {
        "title": "Senior Sales Engineer",
        "description": "Leading strategic accounts and building reusable sales engineering assets."
      },
      "ultimate_goal": {
        "title": "Head of Solutions Engineering",
        "description": "Leading the solutions engineering team and defining the pre-sales technical strategy."
      }
    }
  },
  {
    "job_title": "Systems Designer",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "System Design & Modeling",
        "description": "Producing detailed system designs and UML models that guide technical implementation."
      },
      {
        "title": "Requirements to Architecture",
        "description": "Translating functional requirements into coherent system and component designs."
      },
      {
        "title": "Scalability & Integration Planning",
        "description": "Designing systems with integration points and scalability considerations from the start."
      },
      {
        "title": "Documentation & Standards",
        "description": "Producing clear, structured system documentation that guides development and operations."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Systems Designer",
        "description": "Designing system architectures that translate business requirements into technical specifications."
      },
      "next_milestone": {
        "title": "Senior Systems Designer / Architect",
        "description": "Leading system design for complex enterprise programs and mentoring designers."
      },
      "ultimate_goal": {
        "title": "Enterprise Architect",
        "description": "Defining the organizational technology landscape and transformation architecture."
      }
    }
  },
  {
    "job_title": "Technical Consultant",
    "domain": "IT Support",
    "core_competencies": [
      {
        "title": "Technology Assessment",
        "description": "Evaluating client technology environments and identifying improvement opportunities."
      },
      {
        "title": "Solution Architecture & Advisory",
        "description": "Recommending technical solutions that address business challenges and deliver measurable value."
      },
      {
        "title": "Business Case Development",
        "description": "Building ROI analyses and business cases that support technology investment decisions."
      },
      {
        "title": "Client Engagement Management",
        "description": "Managing consulting relationships and ensuring delivery meets client expectations."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Technical Consultant",
        "description": "Advising clients on technology strategy and delivering implementation guidance."
      },
      "next_milestone": {
        "title": "Senior Technical Consultant",
        "description": "Leading complex consulting engagements and managing client programs."
      },
      "ultimate_goal": {
        "title": "Principal Consultant / Technology Practice Lead",
        "description": "Building and leading a technical consulting practice and setting advisory direction."
      }
    }
  },
  {
    "job_title": "Telecommunications Specialist",
    "domain": "Networking",
    "core_competencies": [
      {
        "title": "VoIP & Unified Communications",
        "description": "Deploying and managing VoIP systems, PBX infrastructure, and unified communications platforms."
      },
      {
        "title": "SIP & Telephony Protocols",
        "description": "Configuring SIP trunking, call routing, and telephony protocol implementations."
      },
      {
        "title": "Network QoS for Voice",
        "description": "Applying QoS configurations that prioritize voice traffic for clear, reliable communications."
      },
      {
        "title": "Cloud Communications Migration",
        "description": "Planning and executing migrations to UCaaS platforms and cloud-based PBX systems."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "Telecommunications Specialist",
        "description": "Managing VoIP, PBX, and unified communications infrastructure."
      },
      "next_milestone": {
        "title": "Senior Telecom Engineer",
        "description": "Leading UC migrations and designing converged voice and data network architectures."
      },
      "ultimate_goal": {
        "title": "Network Architect / UC Lead",
        "description": "Defining the unified communications and WAN strategy for the organization."
      }
    }
  },
  {
    "job_title": "WAN Administrator",
    "domain": "Networking",
    "core_competencies": [
      {
        "title": "WAN Circuit Management",
        "description": "Managing MPLS, SD-WAN, and broadband circuits that connect distributed sites."
      },
      {
        "title": "Routing Protocol Administration",
        "description": "Configuring and maintaining BGP, OSPF, and routing policies across WAN links."
      },
      {
        "title": "Traffic Optimization",
        "description": "Applying traffic shaping and QoS to ensure critical applications receive bandwidth priority."
      },
      {
        "title": "WAN Security & VPN",
        "description": "Maintaining VPN tunnels and firewall configurations that secure WAN-connected sites."
      }
    ],
    "career_path": {
      "current_role": {
        "title": "WAN Administrator",
        "description": "Managing wide-area network infrastructure connecting the organization's sites."
      },
      "next_milestone": {
        "title": "Senior Network Engineer",
        "description": "Leading WAN architecture and SD-WAN adoption across the organization."
      },
      "ultimate_goal": {
        "title": "Network Architect",
        "description": "Designing the enterprise WAN and connectivity strategy aligned to business growth."
      }
    }
  }
];
