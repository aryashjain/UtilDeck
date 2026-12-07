// System design study material. Adapted from donnemartin/system-design-primer
// (https://github.com/donnemartin/system-design-primer), licensed CC BY 4.0.
// Content is paraphrased and summarised. Follow the source links for full detail.

export const SOURCE = {
  name: 'donnemartin/system-design-primer',
  url: 'https://github.com/donnemartin/system-design-primer',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
};

const REPO = SOURCE.url;

// Core topics. Each has the key idea, the trade-offs to name in an interview, and a source link.
export const TOPICS = [
  {
    id: 'scalability',
    name: 'Performance vs scalability',
    summary: 'Performance is how fast one request is served. Scalability is how the system behaves as load grows.',
    tradeoffs: ['Scale up (bigger machine) is simple but has a ceiling and a single point of failure', 'Scale out (more machines) is more complex but can grow further'],
    source: `${REPO}#performance-vs-scalability`,
  },
  {
    id: 'latency',
    name: 'Latency vs throughput',
    summary: 'Latency is the time for one request. Throughput is how many requests the system handles per unit of time.',
    tradeoffs: ['Batching raises throughput and usually adds latency', 'Optimise for the metric users feel: latency for interactive apps, throughput for batch jobs'],
    source: `${REPO}#latency-vs-throughput`,
  },
  {
    id: 'cap',
    name: 'CAP theorem',
    summary: 'When a network partition happens, a system must choose between consistency (CP) and availability (AP).',
    tradeoffs: ['CP: refuse or delay some requests so every reply is up to date', 'AP: answer every request, possibly with stale data'],
    source: `${REPO}#cap-theorem`,
  },
  {
    id: 'consistency',
    name: 'Consistency patterns',
    summary: 'Strong consistency: reads always see the latest write. Eventual consistency: replicas converge over time. Weak consistency: reads may not see a write at all.',
    tradeoffs: ['Strong consistency costs latency and availability', 'Eventual consistency suits feeds, counts and likes; it is risky for balances and inventory'],
    source: `${REPO}#consistency-patterns`,
  },
  {
    id: 'availability',
    name: 'Availability patterns',
    summary: 'Fail-over and replication keep a service up when a node dies. Active-passive keeps a standby; active-active serves from every node.',
    tradeoffs: ['Fail-over takes time to detect and switch, and can lose in-flight writes', 'Active-active is more available but harder to keep consistent'],
    source: `${REPO}#availability-patterns`,
  },
  {
    id: 'dns',
    name: 'Domain name system (DNS)',
    summary: 'DNS maps names to IP addresses. Clients cache answers for a TTL, so changes take time to spread.',
    tradeoffs: ['Low TTL allows fast failover but more DNS load', 'DNS caching can send users to old addresses after a change'],
    source: `${REPO}#domain-name-system`,
  },
  {
    id: 'cdn',
    name: 'Content delivery network (CDN)',
    summary: 'A CDN serves static content from edge servers close to users. Push CDNs get content uploaded ahead of time; pull CDNs fetch on first request.',
    tradeoffs: ['Push: better control, more storage and upkeep', 'Pull: simpler, but the first request to each edge is slower', 'Cached content can be stale until expiry'],
    source: `${REPO}#content-delivery-network`,
  },
  {
    id: 'load-balancer',
    name: 'Load balancer',
    summary: 'A load balancer spreads requests across servers. Layer 4 routes on IP and port. Layer 7 routes on the content of the request, such as headers, cookies and URL.',
    tradeoffs: ['Layer 4 is faster and cheaper', 'Layer 7 is more flexible, for example sending video and billing traffic to different server pools'],
    source: `${REPO}#load-balancer`,
  },
  {
    id: 'reverse-proxy',
    name: 'Reverse proxy (web server)',
    summary: 'A reverse proxy sits in front of web servers and can handle caching, compression, SSL and load balancing.',
    tradeoffs: ['It adds one more hop and a component that must be made redundant'],
    source: `${REPO}#reverse-proxy-web-server`,
  },
  {
    id: 'application',
    name: 'Application layer and microservices',
    summary: 'Splitting the app into services lets teams scale and deploy them independently. Service discovery lets services find each other.',
    tradeoffs: ['More network calls, more failure modes, and harder debugging', 'Worth it when teams and scale demand independence'],
    source: `${REPO}#application-layer`,
  },
  {
    id: 'database',
    name: 'Relational vs NoSQL databases',
    summary: 'SQL gives joins, transactions and a fixed schema. NoSQL trades some of that for flexible schemas and easier horizontal scaling.',
    tradeoffs: ['Start with SQL unless you have a clear reason not to', 'Choose NoSQL for huge write volume, simple access by key, or flexible data'],
    source: `${REPO}#database`,
  },
  {
    id: 'sql-scaling',
    name: 'SQL scaling: replication, federation, sharding',
    summary: 'Replicas help reads. Federation splits data by function (users in one database, orders in another). Sharding splits rows across machines by a key.',
    tradeoffs: ['Replicas add replication lag', 'Federation and sharding make joins and transactions across shards hard', 'Choose the shard key carefully to avoid hot spots'],
    source: `${REPO}#database`,
  },
  {
    id: 'cache',
    name: 'Caching',
    summary: 'Cache-aside loads data on a miss. Write-through writes to the cache and the database together. Write-behind writes to the cache first and the database later. Refresh-ahead reloads hot items before they expire.',
    tradeoffs: ['Cache-aside can serve stale data until TTL expires', 'Write-through is slower on writes but keeps the cache fresh', 'Write-behind is fast but can lose data if the cache fails'],
    source: `${REPO}#cache`,
  },
  {
    id: 'async',
    name: 'Asynchronism: queues and back pressure',
    summary: 'Message queues decouple producers from consumers. Task queues run slow work in the background. Back pressure pushes back on producers when consumers fall behind.',
    tradeoffs: ['Queues absorb spikes but make responses eventual', 'Without back pressure, queues grow until memory runs out'],
    source: `${REPO}#asynchronism`,
  },
  {
    id: 'communication',
    name: 'Communication: HTTP, TCP, UDP, RPC, REST',
    summary: 'TCP is reliable and ordered. UDP is fast and lossy. HTTP runs on TCP. REST models resources. RPC models function calls and can be more efficient between internal services.',
    tradeoffs: ['Use UDP when a late packet is worse than a lost one, such as video or games', 'RPC couples callers to the service; REST is more general for public APIs'],
    source: `${REPO}#communication`,
  },
  {
    id: 'security',
    name: 'Security basics',
    summary: 'Authenticate users, authorise every request, encrypt data in transit, and protect secrets. Rate limiting protects against abuse.',
    tradeoffs: ['Stronger controls add latency and operational cost'],
    source: `${REPO}#security`,
  },
];

// The four-step approach the source recommends for an interview.
export const METHOD_STEPS = [
  {
    title: 'Clarify use cases, constraints and assumptions',
    minutes: 5,
    prompts: ['Who uses it, and how?', 'What are the inputs and outputs?', 'How many users, requests per second, and data?', 'What is the read to write ratio?'],
  },
  {
    title: 'Sketch a high-level design',
    minutes: 8,
    prompts: ['Draw the main components and the connections between them', 'Say why each component is there'],
  },
  {
    title: 'Design the core components in detail',
    minutes: 12,
    prompts: ['Pick the most important use case and walk through it', 'Cover the data model, the API, and how you generate or look up keys', 'Name the database choice and why'],
  },
  {
    title: 'Scale the design and name the trade-offs',
    minutes: 15,
    prompts: ['Find the bottleneck first, then address it', 'Consider load balancers, caches, replicas, sharding, and async work', 'Name what you gave up for each choice', 'Say how you would benchmark and profile to confirm the bottleneck'],
  },
];

// Practice questions. Each has the key requirements to clarify, the components a good answer
// usually includes, the bottleneck to discuss, and a self-check rubric.
export const QUESTIONS = [
  {
    id: 'pastebin',
    title: 'Design Pastebin.com (or Bit.ly)',
    prompt: 'Users paste text and get a short link. Anyone with the link can view the paste. Pastes can expire.',
    clarify: ['Custom aliases or random keys only?', 'Do pastes expire, and can users delete them?', 'Expected pastes per month and read to write ratio?', 'Do we need analytics on views?'],
    estimate: 'About 10 million new pastes a month, around 4 writes/s and 40 reads/s on average. Each paste is about 1.27 KB including metadata, so roughly 450 GB of content in 3 years.',
    components: ['Write API that generates a short key', 'Key generation: base62 of a counter or a hash, with collision handling', 'Metadata store (key, path, expiry) and object store for content', 'CDN or cache for popular pastes', 'Background job that deletes expired pastes'],
    bottleneck: 'Read traffic on popular pastes and the key generation service as write volume grows.',
    rubric: ['Scoped use cases and out-of-scope items', 'Key generation and collision strategy explained', 'Storage split between metadata and content', 'Caching for hot reads', 'Expiry handled without blocking requests'],
    source: `${REPO}/tree/master/solutions/system_design/pastebin`,
  },
  {
    id: 'twitter',
    title: 'Design the Twitter timeline and search',
    prompt: 'Users post tweets, follow others, view a home timeline, view a user timeline, and search tweets.',
    clarify: ['How many users, followers, and tweets per day?', 'How fresh must the timeline be?', 'Is search real time or near real time?', 'Do we include media?'],
    estimate: 'About 500 million tweets a day, around 6,000 tweets/s and 100,000 timeline reads/s. Roughly 10 KB per tweet including media, about 150 TB of new content a month.',
    components: ['Tweet write service', 'Fanout service that pushes tweets to followers\' timelines', 'Memory cache of home timelines', 'User graph service for follow relationships', 'Search cluster with an inverted index', 'Object storage for media, behind a CDN'],
    bottleneck: 'Fanout for users with millions of followers, and the SQL write master.',
    rubric: ['Compare fanout on write and fanout on read', 'Explain a plan for celebrity accounts', 'Keep recent timelines in memory, not everything', 'Name a sharding or NoSQL plan for tweets', 'Discuss search freshness'],
    source: `${REPO}/tree/master/solutions/system_design/twitter`,
  },
  {
    id: 'web-crawler',
    title: 'Design a web crawler',
    prompt: 'A crawler visits pages starting from seed URLs, stores what it finds, and lets users search the results.',
    clarify: ['How many pages? How often do we re-crawl?', 'Do we respect robots.txt?', 'Do we need full text search or just titles?'],
    estimate: 'Plan for billions of pages. Storage and bandwidth for page content dominate, so compress and store content separately from metadata.',
    components: ['URL frontier: a queue of URLs to visit, partitioned by domain', 'Crawler workers that fetch and parse pages', 'Duplicate detection of URLs and content', 'Document store for page content, metadata store for crawl state', 'Indexer that builds an inverted index for search'],
    bottleneck: 'Politeness limits per domain and the cost of duplicate detection at billions of URLs.',
    rubric: ['Frontier design and politeness', 'Duplicate detection with a hash or a probabilistic filter', 'Re-crawl policy', 'Separation of crawl and index pipelines', 'Failure handling and retries'],
    source: `${REPO}/tree/master/solutions/system_design/web_crawler`,
  },
  {
    id: 'mint',
    title: 'Design Mint.com',
    prompt: 'Users link bank accounts, the system imports and categorises transactions, and it recommends a budget.',
    clarify: ['How many linked accounts per user?', 'How often do we sync transactions?', 'Do we build categorisation ourselves or use a service?', 'Is the data security and privacy model in scope?'],
    estimate: 'Model the number of users and accounts first. Sync work is mostly periodic, so batch and queue it rather than sync everything at once.',
    components: ['Account connection service that talks to banks through a third-party aggregator', 'Transaction extraction job that writes to a transactions store', 'Category service for labelling transactions', 'Budget recommendation service that reads history', 'Notification or dashboard service'],
    bottleneck: 'Calling external bank APIs, which are slow and rate limited, so sync must be queued and retried.',
    rubric: ['Plan around external API limits', 'Queue and retry sync jobs', 'Explain categorisation and how users correct it', 'Discuss security of credentials and financial data'],
    source: `${REPO}/tree/master/solutions/system_design/mint`,
  },
  {
    id: 'social-graph',
    title: 'Design the data structures for a social network',
    prompt: 'Users search for other people and see the shortest connection path between them.',
    clarify: ['How many users and average connections?', 'How fast must path queries be?', 'Is the graph updated in real time?'],
    estimate: 'Store each user\'s adjacency list. Path queries grow fast with depth, so limit depth and cache results.',
    components: ['User store keyed by user ID', 'Adjacency list or edge table for connections', 'Graph database option for path queries', 'Search index for names', 'Sharding by user ID, with a plan for cross-shard paths'],
    bottleneck: 'Breadth-first search over a very large graph, and cross-shard traversal.',
    rubric: ['Choose between SQL edges and a graph database, with reasons', 'Explain BFS for shortest path and its cost', 'Plan the shard key and the cross-shard case', 'Cache frequent queries'],
    source: `${REPO}/tree/master/solutions/system_design/social_graph`,
  },
  {
    id: 'query-cache',
    title: 'Design a key-value cache for recent web server queries',
    prompt: 'Save the results of recent queries so web servers can answer repeat requests quickly.',
    clarify: ['How big is each result, and how many do we keep?', 'What eviction policy do we want?', 'Is the cache shared across servers?'],
    estimate: 'Pick a memory budget per node and work out how many results fit. The hit rate depends on how skewed the query traffic is.',
    components: ['In-memory hash table for lookups', 'Doubly linked list for LRU eviction, so get and put are O(1)', 'Shared cache such as Redis or Memcached when many servers need it', 'Consistent hashing to spread keys across cache nodes'],
    bottleneck: 'Cache misses and hot keys, and the cost of rebalancing when nodes are added.',
    rubric: ['LRU with hash map and linked list, O(1) operations', 'Explain when to update or invalidate', 'Consistent hashing and what happens when a node dies', 'Discuss hit rate as the key metric'],
    source: `${REPO}/tree/master/solutions/system_design/query_cache`,
  },
  {
    id: 'sales-rank',
    title: 'Design Amazon\'s sales rank by category',
    prompt: 'Compute the most popular products in each category over the past week, and show them to users.',
    clarify: ['How many products, categories, and sales per day?', 'How fresh must the ranking be?', 'Is the ranking per category only, or also global?'],
    estimate: 'Logs of sales events can be large. Aggregate them in batch rather than per request.',
    components: ['Sales API server writing log files', 'Batch aggregation (MapReduce-style) that counts sales per product per category', 'Aggregate table with the top products per category', 'Read service that serves the precomputed ranking, with a cache'],
    bottleneck: 'Aggregating the full sales log, and serving rankings for many categories at once.',
    rubric: ['Batch versus streaming, with reasons', 'Precompute the top-N per category', 'Caching the read path', 'Freshness trade-off explained'],
    source: `${REPO}/tree/master/solutions/system_design/sales_rank`,
  },
  {
    id: 'scale-aws',
    title: 'Design a system that scales to millions of users on AWS',
    prompt: 'Start from one web server and a database, then grow the design to millions of users. Explain each step.',
    clarify: ['What traffic and data growth do we plan for?', 'Read or write heavy?', 'Which regions do we serve?'],
    estimate: 'Work out the traffic at each stage: users, requests per second, and data size. Each stage should be justified by a bottleneck.',
    components: ['Single box: web server and database together', 'Separate database and static content', 'Load balancer with several web servers and an auto-scaling group', 'Read replicas and a cache', 'CDN for static assets', 'Sharding or NoSQL for the growing data'],
    bottleneck: 'Each stage has its own: the single box, the database, then write volume.',
    rubric: ['Scale in stages, each tied to a bottleneck', 'Benchmark and profile before changing the design', 'Name a cost and an operational trade-off at each stage', 'Discuss security and monitoring'],
    source: `${REPO}/tree/master/solutions/system_design/scaling_aws`,
  },
];

// Quick reference numbers. Source: "Latency numbers every programmer should know" and powers-of-two table in the repo.
export const LATENCY = [
  ['L1 cache reference', '0.5 ns'],
  ['Branch mispredict', '5 ns'],
  ['L2 cache reference', '7 ns'],
  ['Mutex lock/unlock', '25 ns'],
  ['Main memory reference', '100 ns'],
  ['Compress 1 KB with Zippy', '10 µs'],
  ['Send 1 KB over 1 Gbps network', '10 µs'],
  ['Read 4 KB randomly from SSD', '150 µs'],
  ['Read 1 MB sequentially from memory', '250 µs'],
  ['Round trip within same datacenter', '500 µs'],
  ['Read 1 MB sequentially from SSD', '1 ms'],
  ['HDD seek', '10 ms'],
  ['Read 1 MB sequentially from HDD', '30 ms'],
  ['Send packet California → Netherlands → California', '150 ms'],
];

export const POWERS = [
  ['2^10', '1,024', '~1 thousand', '1 KB'],
  ['2^16', '65,536', '', '64 KB'],
  ['2^20', '1,048,576', '~1 million', '1 MB'],
  ['2^30', '1,073,741,824', '~1 billion', '1 GB'],
  ['2^32', '4,294,967,296', '', '4 GB'],
  ['2^40', '1,099,511,627,776', '~1 trillion', '1 TB'],
];

// Quick interview flashcards: a prompt on the front, a short answer on the back.
export const FLASHCARDS = [
  { q: 'Scale up or scale out? Which has the ceiling?', a: 'Scale up adds a bigger machine and has a hard ceiling plus a single point of failure. Scale out adds machines and is more complex but grows further.' },
  { q: 'Layer 4 vs Layer 7 load balancing?', a: 'Layer 4 routes on IP and port (fast, cheap). Layer 7 reads request content such as headers and cookies (flexible, more work).' },
  { q: 'Cache-aside vs write-through?', a: 'Cache-aside loads on a miss and can serve stale data until TTL. Write-through writes cache and database together, so the cache stays fresh but writes are slower.' },
  { q: 'What does CAP ask you to choose?', a: 'During a network partition, pick consistency (CP) or availability (AP).' },
  { q: 'Why use a message queue?', a: 'It decouples producers from consumers, absorbs traffic spikes, and lets slow work run in the background. The cost is that results become eventual.' },
  { q: 'Push CDN vs pull CDN?', a: 'Push: you upload content to the CDN ahead of time. Pull: the CDN fetches on the first request, so that request is slower.' },
  { q: 'How do you make LRU cache operations O(1)?', a: 'Use a hash map for lookups and a doubly linked list to track recency. Move an accessed node to the front, evict from the back.' },
  { q: 'When would you choose NoSQL over SQL?', a: 'Huge write volume, simple access by key, flexible schema, or horizontal scale that is hard with SQL. Start with SQL unless you have a clear reason.' },
  { q: 'What is sharding?', a: 'Splitting rows across machines by a key (for example user ID). It scales writes but makes cross-shard joins and transactions hard.' },
  { q: 'What is back pressure?', a: 'Signalling producers to slow down when consumers fall behind, so queues do not grow until memory runs out.' },
  { q: 'Active-passive vs active-active?', a: 'Active-passive keeps a standby that takes over on failure. Active-active serves traffic from every node: more available, harder to keep consistent.' },
  { q: 'Why do DNS changes take time to spread?', a: 'Resolvers cache answers for the record\'s TTL. A low TTL speeds up changes but increases DNS load.' },
];
