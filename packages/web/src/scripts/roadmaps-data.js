// Career roadmaps shown on the Roadmaps page. Each track has:
//   phases    - learning order, with topics the user can tick off
//   interview - what the hiring loop looks like, from Google's perspective, plus notes for
//               other major companies. Formats change, so the page says to verify on
//               each company's careers portal.
// To add a track, append an entry with a unique id. Progress is keyed by track id and item index.

export const COMPANY_ORDER = ['Google', 'Amazon', 'Meta', 'Netflix', 'Uber', 'Microsoft'];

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
          'Pick one language well (Java, Python, C++, JavaScript or Go) and know its standard library',
          'Variables, control flow, functions, recursion',
          'Object-oriented basics: classes, interfaces, inheritance vs composition',
          'Reading and writing files, errors and exceptions, basic I/O',
          'Git: branches, commits, pull requests, resolving conflicts',
        ],
      },
      {
        title: 'Data structures and algorithms',
        items: [
          'Arrays, strings, two pointers, sliding window, prefix sums',
          'Hash maps and sets: frequency counting, lookups in O(1)',
          'Stacks, queues, monotonic stack, linked lists',
          'Trees and binary search trees, all four traversals',
          'Binary search on answers, not only on sorted arrays',
          'Recursion, backtracking, and dynamic programming (1D, 2D, knapsack, LCS)',
          'Graphs: BFS, DFS, union-find, Dijkstra, topological sort',
          'Heaps and priority queues: top-K, merge K lists',
          'Complexity analysis (Big-O) for every solution you write',
        ],
      },
      {
        title: 'Computer science core',
        items: [
          'How the operating system runs processes and threads',
          'Memory: stack vs heap, garbage collection, pointers and references',
          'Concurrency basics: locks, race conditions, deadlocks, thread safety',
          'How the internet works: HTTP, DNS, TCP vs UDP, TLS',
          'Databases: SQL queries, joins, indexes, transactions, isolation levels',
        ],
      },
      {
        title: 'Building and shipping',
        items: [
          'Build a REST API with your language\'s framework',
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
          'Timed mock interviews, practised out loud',
        ],
      },
    ],
    interview: {
      overview: 'For new-grad and early-career SDE roles, the loop tests whether you can solve unfamiliar problems cleanly and explain your thinking. Expect coding in every round, a system design round from roughly mid-level, and a behavioural round.',
      google: {
        rounds: [
          'Recruiter screen: background, role fit, timeline',
          'Technical phone screen: one or two coding problems, usually on a shared document with no autocomplete and no run button',
          'Onsite or virtual loop, typically 4 to 5 interviews in a day: 2 to 3 coding rounds, 1 system design round (expected from about L4 and up), and 1 "Googleyness and Leadership" behavioural round',
          'Hiring committee reviews the written feedback from every interviewer, separately from the interviewers themselves',
          'Team matching: after committee approval you speak with teams whose work fits your skills',
        ],
        evaluates: [
          'Problem solving: do you clarify requirements, explore approaches and pick one with a reason?',
          'Code quality: readable names, correct edge cases, clean structure, and tests you would actually write',
          'Communication: do you think out loud and take hints well?',
          'Googleyness: ownership, collaboration, comfort with ambiguity, and how you handle disagreement',
        ],
        prep: [
          'Practise coding on a plain editor with no autocomplete, and say your approach before you type',
          'For every problem, state the brute force, then optimise, then state complexity and test edge cases (empty input, duplicates, single element, overflow)',
          'Focus on graphs and dynamic programming, which candidates often report as the hardest rounds',
          'Prepare 5 to 6 STAR stories that show ownership, a conflict you resolved, a failure you learned from, and a time you influenced without authority',
        ],
      },
      companies: {
        Amazon: [
          'Online assessment with coding and work-style questions, then technical rounds that mix coding and CS fundamentals',
          'Behavioural questions are tagged to the 16 Leadership Principles. Prepare 2 to 3 stories for each one, and expect a Bar Raiser on the loop',
          'Coding is judged on correctness and clarity, and the loop often tests scale and cost in the design discussion',
        ],
        Meta: [
          'Recruiter screen, then a technical phone screen of usually two coding problems in about 45 minutes',
          'Onsite is code-heavy: about two coding rounds, one behavioural round focused on impact, and one system design round from around E5',
          'Many candidates now get an AI-enabled coding round. It tests algorithm work plus judgement about when to use AI tools and when to verify their output',
        ],
        Netflix: [
          'Less standardised, with more weight on judgement and culture. Read the culture memo before you apply',
          'Typical path: recruiter, hiring manager conversation, a live technical screen, then a final loop of coding, system design, behavioural and team-fit interviews',
          'Expect hard questions about trade-offs and real production experience, not only speed on puzzles',
        ],
        Uber: [
          'Often starts with a one-hour screen that mixes coding and design',
          'Then about three 60-minute onsite interviews, including a specialty coding round, with a Bar Raiser who leads the debrief',
          'Core values matter. Prepare stories that show customer focus and ownership',
        ],
        Microsoft: [
          'Expect coding, design for more senior levels, and a behavioural round built around growth mindset and customer obsession',
          'The exact format has changed over time, so confirm the current loop with your recruiter',
        ],
      },
    },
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
          'Estimating scale: QPS, storage, bandwidth, back-of-envelope maths',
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
    interview: {
      overview: 'At SDE 2 the bar moves from "can you code" to "can you design and own". Expect a harder coding round, a full system design round, and behavioural rounds that test impact and leadership.',
      google: {
        rounds: [
          'Recruiter screen, then one or two technical phone screens',
          'Onsite of about 4 to 5 interviews: 2 coding rounds, 1 system design round, and 1 "Googleyness and Leadership" round',
          'Hiring committee, then team matching',
        ],
        evaluates: [
          'Coding: harder problems with several edge cases, and clean, tested code under time pressure',
          'System design: requirements, estimates, a high-level diagram, deep dives into one or two components, and trade-offs',
          'Leadership: examples where you drove a project, mentored someone, or changed a team\'s approach',
        ],
        prep: [
          'Practise design rounds out loud on paper: start with requirements and scale, then APIs, data model, and components',
          'Be ready to deep dive: how would you shard this table, what happens when the cache is cold, what fails first?',
          'Prepare stories with numbers: latency cut by X%, cost reduced by Y, incident that you led to resolution',
        ],
      },
      companies: {
        Amazon: [
          'SDE 2 loops weigh Leadership Principles heavily, with several stories per interview',
          'Design questions expect you to talk about cost, operations and failure modes, not only the happy path',
        ],
        Meta: [
          'Expect a system design round focused on product-scale systems (feeds, messaging, notifications)',
          'Behavioural rounds ask for impact and how you worked through conflict with peers',
        ],
        Netflix: [
          'Design and judgement matter more than the coding round. Be ready to defend your choices under pushback',
        ],
        Uber: [
          'Design questions often involve real-time location, matching, or pricing. Study geo-indexing and event processing',
        ],
        Microsoft: [
          'Design rounds are common at this level. Be ready to discuss scalability and maintainability across teams',
        ],
      },
    },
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
          'How LLMs work at a high level: tokens, context windows, sampling, temperature',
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
    interview: {
      overview: 'GenAI loops blend classic software engineering (coding, system design) with LLM-specific questions: how you evaluate, retrieve, and keep a model\'s output reliable in production.',
      google: {
        rounds: [
          'Coding round, usually standard data-structure problems, plus Python fluency',
          'System design of an LLM product: RAG pipeline, chatbot with tool use, or content moderation at scale',
          'ML or GenAI fundamentals: attention, embeddings, fine-tuning trade-offs, evaluation',
          'Googleyness and Leadership round',
        ],
        evaluates: [
          'Can you turn an ambiguous product idea into a measurable system with an eval plan?',
          'Do you know when a model is the wrong tool, and when a simple rule or search is better?',
          'How do you handle cost, latency, safety and privacy at scale?',
        ],
        prep: [
          'Write a small RAG system end to end, then explain each failure mode you found',
          'Practise designing an eval pipeline: dataset, metrics, human review, regression tests',
          'Read the original papers on transformers, RAG and RLHF, and be able to explain them simply',
        ],
      },
      companies: {
        Amazon: [
          'Expect questions on scaling inference, cost per request, and responsible AI, alongside Leadership Principles stories',
        ],
        Meta: [
          'Coding rounds may include AI-assisted problem solving. Know how to verify AI output rather than trust it blindly',
        ],
        Netflix: [
          'Personalisation and recommendation experience is a strong signal. Be ready to discuss offline vs online evaluation',
        ],
        Uber: [
          'Applied ML for real-time systems (ETA, matching, support automation) comes up often',
        ],
        Microsoft: [
          'Copilot-style products and enterprise data privacy are common discussion points',
        ],
      },
    },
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
    interview: {
      overview: 'ML interviews usually have a coding round, an ML fundamentals round (statistics, model choice, metrics), an ML system design round, and a behavioural round. Expect to explain your project decisions in depth.',
      google: {
        rounds: [
          'Coding round, typically data-structure problems in Python',
          'ML fundamentals: bias-variance, regularisation, metrics, why a model is failing',
          'ML system design: for example, a recommendation, ranking or fraud system from data to serving',
          'Googleyness and Leadership round',
        ],
        evaluates: [
          'Can you choose a metric that matches the business goal?',
          'Can you diagnose a model from its errors rather than trying random changes?',
          'Can you design data pipelines, training, evaluation and monitoring as one system?',
        ],
        prep: [
          'Practise ML system design with a fixed structure: problem, data, features, model, offline eval, online eval, serving, monitoring',
          'Be able to derive a simple gradient and explain why a loss function fits the task',
          'Prepare a project story that includes a failed experiment and what you changed',
        ],
      },
      companies: {
        Amazon: [
          'Applied scientists are often asked about scaling and cost, and each round includes Leadership Principles questions',
        ],
        Meta: [
          'ML coding and ML system design are both common. Ranking and feed systems are frequent topics',
        ],
        Netflix: [
          'Recommendation and experimentation design (A/B tests, interleaving) are core topics',
        ],
        Uber: [
          'Forecasting (ETA, demand) and marketplace optimisation come up often. Know time series basics',
        ],
        Microsoft: [
          'Responsible AI and model evaluation for enterprise customers are common discussion points',
        ],
      },
    },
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
    interview: {
      overview: 'SRE loops test operational judgement as much as coding. Expect coding (usually Go or Python automation), production troubleshooting, reliability design, and behavioural questions about incidents.',
      google: {
        rounds: [
          'Coding round: practical scripting or data-structure problems',
          'Systems design: design a service with SLOs, monitoring, rollout and failure handling',
          'Troubleshooting or incident scenario: walk through how you would diagnose a latency spike',
          'Googleyness and Leadership round',
        ],
        evaluates: [
          'Can you reason about failure modes and blast radius?',
          'Do you choose SLOs and alerts that reflect user pain?',
          'Can you automate toil, and do you write postmortems that lead to fixes?',
        ],
        prep: [
          'Read the free Google SRE book chapters on SLOs, monitoring, and incident management',
          'Practise walking through an outage from symptom to root cause, out loud',
          'Prepare stories about an incident you ran, what you changed afterwards, and how you worked with other teams',
        ],
      },
      companies: {
        Amazon: [
          'Operational excellence and ownership appear in the Leadership Principles rounds. Prepare incident stories',
        ],
        Meta: [
          'Production engineering interviews emphasise debugging live systems and scaling infrastructure',
        ],
        Netflix: [
          'Chaos engineering and resilience of streaming systems come up often',
        ],
        Uber: [
          'Reliability of real-time, multi-region systems is a common design topic',
        ],
        Microsoft: [
          'Azure-style operational questions and cloud architecture are common',
        ],
      },
    },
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
    interview: {
      overview: 'DevOps interviews mix scripting and coding, pipeline and infrastructure design, and troubleshooting. Expect a hands-on exercise, a design discussion, and behavioural questions about working across teams.',
      google: {
        rounds: [
          'Coding round: scripting or general problem solving in Python or Go',
          'Systems design: CI/CD and deployment platform for many services',
          'Troubleshooting scenario: a failed deploy or a broken rollout',
          'Googleyness and Leadership round',
        ],
        evaluates: [
          'Can you design safe rollouts and rollbacks?',
          'Do you automate the right things and avoid manual steps?',
          'Do you make platforms that other teams can use without you?',
        ],
        prep: [
          'Build a small pipeline that deploys a service with a canary and automatic rollback',
          'Practise explaining trade-offs between build time, cost and safety',
          'Prepare stories about a platform improvement and its effect on other teams',
        ],
      },
      companies: {
        Amazon: [
          'Expect Leadership Principles questions alongside infrastructure design. Be ready to talk about cost and operations',
        ],
        Meta: [
          'Large-scale deployment and monorepo tooling are common discussion topics',
        ],
        Netflix: [
          'Resilience and automated recovery are emphasised. Be ready to discuss chaos tooling',
        ],
        Uber: [
          'Multi-region deployments and reliable release pipelines come up often',
        ],
        Microsoft: [
          'Azure DevOps, GitHub Actions and infrastructure as code are typical areas',
        ],
      },
    },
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
    interview: {
      overview: 'Data engineering loops usually include SQL, a coding round in Python, pipeline design, and behavioural questions. Expect to reason about data volume, correctness and cost.',
      google: {
        rounds: [
          'SQL and data-manipulation round with a live query',
          'Coding round in Python',
          'Data pipeline design: sources, transformations, storage, orchestration and failure recovery',
          'Googleyness and Leadership round',
        ],
        evaluates: [
          'Can you write correct SQL on messy data and explain the query plan?',
          'Can you design for late data, duplicates and backfills?',
          'Do you think about cost at petabyte scale?',
        ],
        prep: [
          'Practise window functions and deduplication until they feel routine',
          'Design a pipeline on paper with idempotent loads and clear data contracts',
          'Prepare stories about a data quality incident and what you put in place to prevent it',
        ],
      },
      companies: {
        Amazon: [
          'Redshift and data lake design appear often. Leadership Principles stories are required',
        ],
        Meta: [
          'Expect SQL-heavy analytics questions and large-scale pipeline design',
        ],
        Netflix: [
          'Streaming and event data at very high volume are common topics',
        ],
        Uber: [
          'Real-time data for pricing and marketplace operations is a frequent design topic',
        ],
        Microsoft: [
          'Fabric, Synapse and Azure data services are common areas',
        ],
      },
    },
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
    interview: {
      overview: 'Frontend loops usually include a coding round in JavaScript or TypeScript, a UI build exercise, a system design round for web apps, and behavioural questions. Accessibility and performance come up in most rounds.',
      google: {
        rounds: [
          'JavaScript coding round: data structures and problem solving in the browser',
          'UI coding exercise: build a component with state, events and accessibility',
          'Front-end system design: a feed, editor or dashboard with performance budgets',
          'Googleyness and Leadership round',
        ],
        evaluates: [
          'Can you build accessible components without a framework crutch?',
          'Do you measure performance and know what to fix first?',
          'Do you handle loading, error and offline states?',
        ],
        prep: [
          'Build a small app that uses keyboard navigation, screen readers and a performance budget',
          'Practise explaining the browser rendering pipeline and what triggers reflow',
          'Prepare stories about a performance or accessibility improvement you shipped',
        ],
      },
      companies: {
        Amazon: [
          'Expect Leadership Principles stories and design of customer-facing UI at scale',
        ],
        Meta: [
          'React internals and UI coding rounds are common. Know hooks and rendering behaviour well',
        ],
        Netflix: [
          'Playback performance and TV or device UIs are frequent topics',
        ],
        Uber: [
          'Real-time map and location UIs are common design topics',
        ],
        Microsoft: [
          'Fluent UI, accessibility standards and cross-browser behaviour are common areas',
        ],
      },
    },
  },
];
