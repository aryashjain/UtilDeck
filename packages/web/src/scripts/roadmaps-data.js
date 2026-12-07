// Career roadmaps shown on the Roadmaps page. Each track has phases in the order
// they are usually learned, and each phase lists topics. To add a track, append an
// entry to ROADMAPS with a unique id; progress is keyed by track id and item index.

export const ROADMAPS = [
  {
    id: 'sde',
    name: 'SDE',
    title: 'Software Development Engineer',
    summary: 'Core programming, data structures and algorithms, system basics and your first production code.',
    phases: [
      {
        title: 'Programming foundations',
        items: [
          'Pick one language well (Java, Python, C++, JavaScript or Go)',
          'Variables, control flow, functions, recursion',
          'Object-oriented basics: classes, interfaces, inheritance vs composition',
          'Reading and writing files, errors and exceptions, basic I/O',
          'Git: branches, commits, pull requests, resolving conflicts',
        ],
      },
      {
        title: 'Data structures and algorithms',
        items: [
          'Arrays, strings, two pointers, sliding window',
          'Hash maps and sets',
          'Stacks, queues, linked lists',
          'Trees and binary search trees, tree traversals',
          'Binary search and sorting',
          'Recursion, backtracking, and dynamic programming basics',
          'Graphs: BFS, DFS, shortest paths, topological sort',
          'Complexity analysis (Big-O) for every solution you write',
        ],
      },
      {
        title: 'Computer science core',
        items: [
          'How the operating system runs processes and threads',
          'Memory: stack vs heap, garbage collection, pointers and references',
          'Concurrency basics: locks, race conditions, deadlocks',
          'How the internet works: HTTP, DNS, TCP vs UDP, TLS',
          'Databases: SQL queries, joins, indexes, transactions',
        ],
      },
      {
        title: 'Building and shipping',
        items: [
          'Build a REST API with a framework of your language',
          'Write unit tests and integration tests',
          'Store data in a relational database and an in-memory cache',
          'Containerise an app with Docker and deploy it to a cloud',
          'Logging, basic monitoring, and reading stack traces',
        ],
      },
      {
        title: 'Engineering practice',
        items: [
          'Design patterns you actually use (factory, strategy, observer)',
          'Code review habits and writing clear design docs',
          'Basic system design: client, server, database, cache, queue',
          'Mock interviews and timed problem solving',
        ],
      },
    ],
  },
  {
    id: 'sde2',
    name: 'SDE 2',
    title: 'Senior Software Engineer (SDE 2)',
    summary: 'Owning features end to end, designing systems, and raising the quality of your team.',
    phases: [
      {
        title: 'Own a feature end to end',
        items: [
          'Turn a vague product requirement into a written design',
          'Break work into milestones and estimate with honest ranges',
          'Plan rollouts with feature flags and staged releases',
          'Write migration plans for schema or API changes',
        ],
      },
      {
        title: 'System design',
        items: [
          'Scale reads and writes: replication, sharding, partitioning',
          'Caching strategies and cache invalidation',
          'Message queues and event-driven design',
          'Consistency models, idempotency, retries and backoff',
          'Rate limiting, load balancing and API gateways',
          'Designing for failure: timeouts, circuit breakers, bulkheads',
        ],
      },
      {
        title: 'Production excellence',
        items: [
          'Define SLIs, SLOs and alerts that page only when it matters',
          'Debug production incidents with logs, metrics and traces',
          'Performance profiling and fixing the top bottleneck first',
          'Security basics: authN vs authZ, secrets, input validation, OWASP top 10',
        ],
      },
      {
        title: 'Influence beyond your code',
        items: [
          'Mentor newer engineers through reviews and pairing',
          'Write postmortems that focus on systems, not people',
          'Document architecture decisions (ADRs) and keep them current',
          'Push back on scope with data, and say no clearly',
        ],
      },
    ],
  },
  {
    id: 'genai',
    name: 'GenAI',
    title: 'Generative AI Engineer',
    summary: 'Build products on top of large language models: prompting, retrieval, tool use, evaluation and deployment.',
    phases: [
      {
        title: 'Foundations',
        items: [
          'Python and basic data handling with pandas or similar',
          'How LLMs work at a high level: tokens, context windows, sampling',
          'Calling an LLM API: messages, system prompts, streaming, structured output',
          'Prompt design: instructions, examples, output formats, few-shot prompting',
        ],
      },
      {
        title: 'Building with LLMs',
        items: [
          'Embeddings and vector search',
          'Retrieval-augmented generation (RAG): chunking, indexing, reranking',
          'Tool calling and function schemas',
          'Agents: planning loops, memory, and when not to use an agent',
          'Working with LLM frameworks, and when plain code is better',
        ],
      },
      {
        title: 'Evaluation and reliability',
        items: [
          'Build an eval set before you tune prompts',
          'Automatic and human evaluation, LLM-as-judge with checks',
          'Measure hallucination, retrieval recall and latency',
          'Guardrails: prompt injection defence, PII handling, output validation',
        ],
      },
      {
        title: 'Fine-tuning and models',
        items: [
          'When to fine-tune vs prompt vs retrieve',
          'Parameter-efficient fine-tuning (LoRA, QLoRA)',
          'Model choice: cost, latency, context length, open vs hosted',
          'Quantisation and self-hosting basics',
        ],
      },
      {
        title: 'Production',
        items: [
          'Serve models behind an API with timeouts and retries',
          'Caching, batching and token cost tracking',
          'Observability for prompts, traces and model versions',
          'Ship a complete project: RAG app or agent with an eval report',
        ],
      },
    ],
  },
  {
    id: 'ml-ai',
    name: 'ML & AI',
    title: 'Machine Learning / AI Engineer',
    summary: 'Math and statistics, classical machine learning, deep learning, and taking models into production.',
    phases: [
      {
        title: 'Math and Python',
        items: [
          'Python, NumPy and pandas',
          'Linear algebra: vectors, matrices, dot products, eigenvalues',
          'Probability and statistics: distributions, expectation, hypothesis testing',
          'Calculus for ML: derivatives, gradients, chain rule',
        ],
      },
      {
        title: 'Classical machine learning',
        items: [
          'Supervised learning: linear and logistic regression, decision trees',
          'Ensembles: random forests, gradient boosting',
          'Unsupervised learning: clustering, dimensionality reduction',
          'Train, validation and test splits, cross-validation',
          'Metrics: precision, recall, F1, ROC-AUC, RMSE',
          'Overfitting, regularisation and feature engineering',
        ],
      },
      {
        title: 'Deep learning',
        items: [
          'Neural networks, backpropagation, activation functions',
          'PyTorch: tensors, autograd, training loops',
          'CNNs for images, RNNs and sequence basics',
          'Transformers and attention',
          'Transfer learning and pretrained models',
        ],
      },
      {
        title: 'MLOps',
        items: [
          'Experiment tracking and versioning data and models',
          'Reproducible training pipelines',
          'Serving models with a REST API, batching and latency targets',
          'Monitoring for data drift and model performance decay',
        ],
      },
      {
        title: 'Projects that prove it',
        items: [
          'End-to-end project: data, model, evaluation, deployment',
          'Write up results with baselines and honest error analysis',
          'Read and reimplement one paper per month',
        ],
      },
    ],
  },
  {
    id: 'sre',
    name: 'SRE',
    title: 'Site Reliability Engineer',
    summary: 'Keep systems reliable and fast: monitoring, incident response, automation and capacity planning.',
    phases: [
      {
        title: 'Linux and networking',
        items: [
          'Linux: processes, file systems, permissions, systemd',
          'Shell scripting and text tools: grep, awk, sed, jq',
          'Networking: TCP/IP, DNS, load balancers, TLS certificates',
          'Troubleshooting with curl, dig, tcpdump and ss',
        ],
      },
      {
        title: 'Infrastructure as code',
        items: [
          'Cloud basics on one provider: compute, storage, networking, IAM',
          'Terraform or Pulumi: modules, state, plan and apply workflow',
          'Containers and Kubernetes: pods, deployments, services, ingress',
          'Configuration management and GitOps',
        ],
      },
      {
        title: 'Observability',
        items: [
          'Metrics, logs and traces, and what each one answers',
          'Prometheus queries and Grafana dashboards',
          'OpenTelemetry instrumentation',
          'Alert design: symptoms over causes, no alert fatigue',
        ],
      },
      {
        title: 'Reliability engineering',
        items: [
          'SLIs, SLOs and error budgets',
          'Incident response: on-call, severity levels, roles, comms',
          'Blameless postmortems and follow-up actions',
          'Capacity planning, autoscaling and load testing',
          'Chaos experiments and disaster recovery drills',
        ],
      },
      {
        title: 'Automation',
        items: [
          'CI/CD pipelines with safe rollbacks and canary releases',
          'Automate toil away: runbooks turned into scripts or operators',
          'Write a small internal tool in Go or Python',
        ],
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    title: 'DevOps Engineer',
    summary: 'Build the pipelines, environments and cloud platforms that let teams ship safely and often.',
    phases: [
      {
        title: 'Foundations',
        items: [
          'Linux command line and shell scripting',
          'Git workflows and branching strategies',
          'Networking basics: DNS, HTTP, ports, firewalls',
        ],
      },
      {
        title: 'CI/CD',
        items: [
          'Build pipelines with GitHub Actions, GitLab CI or Jenkins',
          'Automated tests in pipelines, artifact management',
          'Deployment strategies: blue-green, canary, rolling',
          'Secrets management in pipelines',
        ],
      },
      {
        title: 'Containers and orchestration',
        items: [
          'Docker: images, layers, volumes, networking, multi-stage builds',
          'Kubernetes: workloads, services, config, autoscaling',
          'Helm charts and package management',
        ],
      },
      {
        title: 'Cloud and infrastructure as code',
        items: [
          'One cloud provider in depth: IAM, VPC, compute, managed databases',
          'Terraform: modules, remote state, workspaces',
          'Cost monitoring and tagging',
        ],
      },
      {
        title: 'Operations and security',
        items: [
          'Monitoring and logging stack',
          'Policy as code and security scanning in pipelines',
          'Backup and restore drills',
        ],
      },
    ],
  },
  {
    id: 'data-engineering',
    name: 'Data Engineering',
    title: 'Data Engineer',
    summary: 'Move, store and transform data reliably so analysts and models can trust it.',
    phases: [
      {
        title: 'SQL and Python',
        items: [
          'SQL: joins, window functions, CTEs, query plans',
          'Python for data: pandas, file formats (CSV, JSON, Parquet)',
          'Git and writing tested code',
        ],
      },
      {
        title: 'Data modelling and warehousing',
        items: [
          'Star and snowflake schemas, slowly changing dimensions',
          'Warehouses and lakehouses: BigQuery, Snowflake, Redshift or Databricks',
          'Partitioning and clustering for cost and speed',
        ],
      },
      {
        title: 'Pipelines',
        items: [
          'Batch processing with Spark',
          'Orchestration with Airflow or Dagster',
          'Streaming basics with Kafka and event time',
          'Incremental loads and backfills',
        ],
      },
      {
        title: 'Quality and governance',
        items: [
          'Data tests: nulls, uniqueness, freshness, referential integrity',
          'Lineage, documentation and a data catalogue',
          'Access control and PII handling',
        ],
      },
    ],
  },
  {
    id: 'frontend',
    name: 'Frontend',
    title: 'Frontend Engineer',
    summary: 'Build fast, accessible, maintainable user interfaces for the web.',
    phases: [
      {
        title: 'Web fundamentals',
        items: [
          'Semantic HTML and accessibility basics (ARIA, keyboard navigation)',
          'CSS layout: flexbox, grid, responsive design',
          'JavaScript: closures, promises, async/await, the event loop',
          'Browser APIs: fetch, storage, DOM events',
        ],
      },
      {
        title: 'A component framework',
        items: [
          'React, Vue or Svelte: components, props, state',
          'Routing and data fetching',
          'Forms and validation',
          'State management: when local state is enough',
        ],
      },
      {
        title: 'Tooling and testing',
        items: [
          'TypeScript for real projects',
          'Bundlers and build tools (Vite, webpack basics)',
          'Unit tests and end-to-end tests (Vitest or Jest, Playwright)',
        ],
      },
      {
        title: 'Performance and quality',
        items: [
          'Core Web Vitals: LCP, INP, CLS',
          'Code splitting, lazy loading, image optimisation',
          'Error tracking and analytics',
          'Security: XSS, CSP, safe handling of user input',
        ],
      },
    ],
  },
];
