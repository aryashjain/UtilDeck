// Icons for system design diagrams. Architecture glyphs are inline SVG. Tech logos come from the
// devicon set (https://github.com/devicons/devicon, MIT), served by jsDelivr with CORS enabled.

const STROKE = '#4f46e5';

function glyph(body) {
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="${STROKE}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`
  );
}

const DEVICON = name => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}.svg`;

export const ICON_GROUPS = [
  {
    name: 'Architecture',
    icons: [
      { id: 'client', label: 'Client', src: glyph('<rect x="8" y="10" width="48" height="32" rx="4"/><path d="M24 54h16M32 42v12"/>') },
      { id: 'server', label: 'Server', src: glyph('<rect x="10" y="8" width="44" height="14" rx="3"/><rect x="10" y="25" width="44" height="14" rx="3"/><rect x="10" y="42" width="44" height="14" rx="3"/><path d="M18 15h.1M18 32h.1M18 49h.1"/>') },
      { id: 'database', label: 'Database', src: glyph('<ellipse cx="32" cy="14" rx="20" ry="8"/><path d="M12 14v36c0 4.4 9 8 20 8s20-3.6 20-8V14"/><path d="M12 32c0 4.4 9 8 20 8s20-3.6 20-8"/>') },
      { id: 'queue', label: 'Queue', src: glyph('<rect x="6" y="22" width="12" height="20" rx="2"/><rect x="22" y="22" width="12" height="20" rx="2"/><rect x="38" y="22" width="12" height="20" rx="2"/><path d="M54 32h4M55 29l3 3-3 3"/>') },
      { id: 'cache', label: 'Cache', src: glyph('<rect x="8" y="8" width="48" height="48" rx="10"/><path d="M34 16L22 34h10l-4 14 12-18H30z"/>') },
      { id: 'loadbalancer', label: 'Load balancer', src: glyph('<circle cx="32" cy="12" r="6"/><path d="M32 18v10M32 28L14 42M32 28v14M32 28l18 14"/><rect x="8" y="42" width="12" height="12" rx="2"/><rect x="26" y="42" width="12" height="12" rx="2"/><rect x="44" y="42" width="12" height="12" rx="2"/>') },
      { id: 'cdn', label: 'CDN', src: glyph('<circle cx="32" cy="32" r="22"/><ellipse cx="32" cy="32" rx="10" ry="22"/><path d="M10 32h44M14 20h36M14 44h36"/>') },
      { id: 'gateway', label: 'API gateway', src: glyph('<rect x="6" y="12" width="14" height="40" rx="2"/><rect x="44" y="12" width="14" height="40" rx="2"/><path d="M20 32h24M38 26l6 6-6 6"/>') },
      { id: 'microservice', label: 'Microservice', src: glyph('<rect x="6" y="6" width="18" height="18" rx="3"/><rect x="40" y="6" width="18" height="18" rx="3"/><rect x="23" y="40" width="18" height="18" rx="3"/><path d="M24 15h16M15 24v8h8M49 24v8h-8"/>') },
      { id: 'search', label: 'Search index', src: glyph('<circle cx="28" cy="28" r="16"/><path d="M40 40l16 16"/>') },
      { id: 'bucket', label: 'Object storage', src: glyph('<path d="M12 16h40l-5 38H17z"/><ellipse cx="32" cy="16" rx="20" ry="5"/>') },
      { id: 'dns', label: 'DNS', src: glyph('<rect x="6" y="14" width="52" height="36" rx="6"/><text x="32" y="40" font-size="14" text-anchor="middle" fill="#4f46e5" stroke="none" font-family="sans-serif">DNS</text>') },
      { id: 'worker', label: 'Worker', src: glyph('<circle cx="32" cy="32" r="10"/><path d="M32 6v10M32 48v10M6 32h10M48 32h10M14 14l7 7M43 43l7 7M50 14l-7 7M21 43l-7 7"/>') },
    ],
  },
  {
    name: 'Tech',
    icons: [
      { id: 'redis', label: 'Redis', src: DEVICON('redis/redis-original') },
      { id: 'postgres', label: 'PostgreSQL', src: DEVICON('postgresql/postgresql-original') },
      { id: 'mysql', label: 'MySQL', src: DEVICON('mysql/mysql-original') },
      { id: 'mongodb', label: 'MongoDB', src: DEVICON('mongodb/mongodb-original') },
      { id: 'elasticsearch', label: 'Elasticsearch', src: DEVICON('elasticsearch/elasticsearch-original') },
      { id: 'kafka', label: 'Kafka', src: DEVICON('apachekafka/apachekafka-original') },
      { id: 'rabbitmq', label: 'RabbitMQ', src: DEVICON('rabbitmq/rabbitmq-original') },
      { id: 'nginx', label: 'NGINX', src: DEVICON('nginx/nginx-original') },
      { id: 'docker', label: 'Docker', src: DEVICON('docker/docker-original') },
      { id: 'kubernetes', label: 'Kubernetes', src: DEVICON('kubernetes/kubernetes-plain') },
      { id: 'aws', label: 'AWS', src: DEVICON('amazonwebservices/amazonwebservices-original') },
      { id: 'cloudflare', label: 'Cloudflare', src: DEVICON('cloudflare/cloudflare-original') },
      { id: 'prometheus', label: 'Prometheus', src: DEVICON('prometheus/prometheus-original') },
      { id: 'grafana', label: 'Grafana', src: DEVICON('grafana/grafana-original') },
    ],
  },
];

const BY_ID = new Map(ICON_GROUPS.flatMap(g => g.icons).map(i => [i.id, i]));

export function getIcon(id) {
  return BY_ID.get(id) || null;
}
