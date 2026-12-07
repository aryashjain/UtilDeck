// Real-world interview questions, keyed by roadmap id. Each question has a round type:
//   Coding, System design, Scenario (a production or product problem), Behavioural, ML, Troubleshooting.
// These are the common styles of question reported for each role. They are not verbatim
// questions from any one company, and interviewers often vary them.

export const QUESTION_TYPES = ['Coding', 'System design', 'Scenario', 'Troubleshooting', 'ML', 'Behavioural'];

export const QUESTIONS = {
  sde: [
    { type: 'Coding', q: 'Given a stream of search queries, return the top 10 most frequent in the last 5 minutes.' },
    { type: 'Coding', q: 'Implement an LRU cache with O(1) get and put. Then make it thread-safe.' },
    { type: 'Coding', q: 'Merge K sorted log files that are too large to fit in memory.' },
    { type: 'Coding', q: 'Given a grid of rooms with gates, fill each room with its distance to the nearest gate.' },
    { type: 'Coding', q: 'Design and implement a rate limiter that allows N requests per user per minute.' },
    { type: 'Scenario', q: 'A user submits a form twice because the page froze. How do you make the API idempotent?' },
    { type: 'Scenario', q: 'You are asked to add "recently viewed items" to a product page. Where do you store the data and why?' },
    { type: 'System design', q: 'Design a URL shortener. Cover ID generation, redirects at high read volume, and analytics.' },
    { type: 'System design', q: 'Design a parking lot system with multiple vehicle types and floors.' },
    { type: 'Troubleshooting', q: 'An API latency graph doubled at 3pm yesterday. Walk me through how you would find the cause.' },
    { type: 'Behavioural', q: 'Tell me about a bug you shipped to production. How did you find it and what did you change?' },
    { type: 'Behavioural', q: 'Tell me about a time you disagreed with a teammate about a technical decision.' },
  ],
  sde2: [
    { type: 'System design', q: 'Design a notification system that sends email, SMS and push, with retries and per-user limits.' },
    { type: 'System design', q: 'Design a news feed for 100 million users. How do you handle celebrities with millions of followers?' },
    { type: 'System design', q: 'Design a distributed job scheduler that runs each job exactly once.' },
    { type: 'System design', q: 'Design a typeahead search that returns suggestions in under 100ms.' },
    { type: 'Coding', q: 'Design a hit counter that answers "hits in the last 300 seconds" with limited memory.' },
    { type: 'Coding', q: 'Given a dependency graph of services, find the order to deploy them and detect cycles.' },
    { type: 'Scenario', q: 'Your team wants to migrate a live table with 2 billion rows to a new schema with no downtime. Plan it.' },
    { type: 'Scenario', q: 'A payment service is timing out only for one region. What do you check first, and what do you change?' },
    { type: 'Troubleshooting', q: 'Your service\'s memory climbs steadily after each deploy. How do you find the leak in production?' },
    { type: 'Behavioural', q: 'Tell me about a project where the scope doubled midway. What did you do?' },
    { type: 'Behavioural', q: 'Describe a time you mentored an engineer who was struggling. What worked?' },
  ],
  genai: [
    { type: 'System design', q: 'Design a customer-support chatbot that answers from the company\'s help docs and hands off to a human when unsure.' },
    { type: 'System design', q: 'Design a RAG system over 50 million documents that updates every hour.' },
    { type: 'Scenario', q: 'The model gives a confident but wrong answer 5% of the time. How do you measure and reduce this?' },
    { type: 'Scenario', q: 'How would you stop users from injecting instructions into your summarisation feature?' },
    { type: 'Scenario', q: 'Your inference cost doubled after a prompt change. How do you investigate and roll back safely?' },
    { type: 'ML', q: 'When would you fine-tune a model instead of improving retrieval? Give a concrete example.' },
    { type: 'Coding', q: 'Implement a function that chunks a document by tokens with overlap, and keeps sentences intact.' },
    { type: 'Behavioural', q: 'Tell me about a time an AI feature you built did not work as expected in real use.' },
  ],
  'ml-ai': [
    { type: 'ML', q: 'Your fraud model has 99% accuracy. Why might that be a bad model?' },
    { type: 'ML', q: 'How would you choose between precision and recall for a medical screening model?' },
    { type: 'ML', q: 'Explain bias and variance, then tell me how you would diagnose each from learning curves.' },
    { type: 'System design', q: 'Design a recommendation system for a video app: candidate generation, ranking, and cold start.' },
    { type: 'System design', q: 'Design a model that predicts delivery time (ETA) and serves it at 10,000 requests per second.' },
    { type: 'Scenario', q: 'An A/B test shows +2% clicks but -1% revenue. Do you ship it?' },
    { type: 'Scenario', q: 'The model\'s accuracy drops 8% after a data pipeline change. What do you check?' },
    { type: 'Coding', q: 'Implement k-means from scratch and explain its convergence and failure modes.' },
    { type: 'Behavioural', q: 'Tell me about a model you put into production. What went wrong after launch?' },
  ],
  sre: [
    { type: 'Troubleshooting', q: 'p99 latency for checkout jumped from 200ms to 2s. Walk me through your first 10 minutes.' },
    { type: 'Troubleshooting', q: 'A node in a Kubernetes cluster keeps restarting. What do you check, in order?' },
    { type: 'Troubleshooting', q: 'DNS lookups fail intermittently from one availability zone. How do you narrow it down?' },
    { type: 'System design', q: 'Design a multi-region service with a 99.99% availability target. What fails, and how do you know?' },
    { type: 'System design', q: 'Design the alerting for a payments service. Which signals page someone, and which only create tickets?' },
    { type: 'Scenario', q: 'Your error budget is nearly spent with three weeks left in the quarter. What do you tell product?' },
    { type: 'Coding', q: 'Write a script that reads access logs and reports the top 5 endpoints by 5xx error rate per hour.' },
    { type: 'Behavioural', q: 'Tell me about an incident you led. What did the postmortem change?' },
  ],
  devops: [
    { type: 'System design', q: 'Design a CI/CD platform for 300 services with independent deploy cycles and shared libraries.' },
    { type: 'System design', q: 'Design a deployment strategy for a service that cannot have any downtime and has database migrations.' },
    { type: 'Troubleshooting', q: 'A deployment succeeded, but half the pods are in CrashLoopBackOff. Walk me through the diagnosis.' },
    { type: 'Scenario', q: 'A developer committed a secret to the repo. What do you do in the next hour?' },
    { type: 'Scenario', q: 'Cloud spend rose 40% this month. How do you find the cause and prevent a repeat?' },
    { type: 'Coding', q: 'Write a script that finds Docker images older than 30 days that no running container uses.' },
    { type: 'Behavioural', q: 'Tell me about a time you persuaded a team to adopt a platform change they did not want.' },
  ],
  'data-engineering': [
    { type: 'Coding', q: 'Given events with user ID and timestamp, find each user\'s longest session with a 30-minute inactivity gap.' },
    { type: 'Coding', q: 'Write SQL to find customers whose orders grew for three consecutive months.' },
    { type: 'System design', q: 'Design a pipeline that ingests 5 TB of clickstream data a day and serves dashboards with a 15-minute delay.' },
    { type: 'Scenario', q: 'A nightly job ran twice and doubled the revenue numbers. How do you make the pipeline idempotent?' },
    { type: 'Scenario', q: 'An upstream team renamed a column without warning. How do you detect and contain that?' },
    { type: 'Troubleshooting', q: 'A Spark job that used to take 20 minutes now takes 3 hours. How do you find the cause?' },
    { type: 'Behavioural', q: 'Tell me about a data quality problem that reached a business decision. How did you prevent a repeat?' },
  ],
  frontend: [
    { type: 'Coding', q: 'Build an autocomplete input with debounce, keyboard navigation and ARIA roles.' },
    { type: 'Coding', q: 'Implement a virtualised list that renders 100,000 rows smoothly.' },
    { type: 'Coding', q: 'Write a function that deep-clones an object with cycles and Dates.' },
    { type: 'System design', q: 'Design the front end of an online document editor with real-time collaboration.' },
    { type: 'System design', q: 'Design an image-heavy product listing page that loads fast on slow mobile networks.' },
    { type: 'Troubleshooting', q: 'Users report that a page freezes for two seconds after clicking "Add to cart". How do you find out why?' },
    { type: 'Scenario', q: 'A design system component fails the accessibility audit. How do you fix it without breaking the other 40 pages?' },
    { type: 'Behavioural', q: 'Tell me about a performance improvement you shipped. How did you measure it?' },
  ],
};

// A simple answer skeleton for each round type. Students use it to structure a spoken answer.
export const OUTLINES = {
  Coding: ['Restate the problem and ask about input size and edge cases', 'Explain a brute-force approach and its complexity', 'Improve it: name the data structure or pattern that removes the bottleneck', 'Write the code, clearly named, one idea per block', 'Walk through two examples, including an edge case', 'State final time and space complexity'],
  'System design': ['Clarify requirements: users, features, what is out of scope', 'Estimate scale: requests per second, storage, bandwidth', 'Sketch the API and the core data model', 'Draw the high-level components and data flow', 'Deep dive into one hard part: scaling, consistency or failure', 'Name the trade-offs and what you would do with more time'],
  Scenario: ['Clarify the impact: who is affected and how badly', 'Contain it first: stop the damage before finding the cause', 'Form hypotheses and test the cheapest one first', 'Decide the fix and how you will verify it', 'Prevent a repeat: tests, alerts, or a design change'],
  Troubleshooting: ['Describe the symptom with numbers: when it started, who sees it', 'Check what changed recently: deploys, config, traffic, dependencies', 'Narrow the scope: one region, one service, one customer?', 'Use metrics, logs and traces to test a specific hypothesis', 'Mitigate first, then find the root cause, then write it up'],
  ML: ['Frame the problem and the business metric it should move', 'Start with a simple baseline and say what it scores', 'Check the data: leakage, imbalance, missing values, time splits', 'Pick a model and justify it against the baseline', 'Evaluate with the right metric and error analysis', 'Plan serving, monitoring and retraining'],
  Behavioural: ['Situation: one or two sentences of context', 'Task: what you were responsible for', 'Action: what you did, using "I" for your own part', 'Result: a measurable outcome, if possible', 'Reflection: what you would do differently'],
};
