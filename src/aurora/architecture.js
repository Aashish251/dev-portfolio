export const systems = [
  {
    id: 'matching-engine',
    name: 'Order Matching Engine',
    category: 'Low-latency trading',
    icon: 'activity',
    outcome: '<1 ms',
    benchmark: 'Matching latency',
    secondaryOutcome: '2',
    secondaryBenchmark: 'Cache layers',
    summary:
      'I built a Java engine that matches buy and sell orders by price and arrival time. It keeps matching orders while earlier trades settle.',
    decisions: [
      [
        'Order priority',
        'An LMAX Disruptor ring buffer feeds orders to the matching engine without lock contention. At the same price, the earliest order wins.',
      ],
      [
        'Independent settlement',
        'Kafka delivers trades to the settlement service at least once. PostgreSQL uses optimistic locking to detect conflicting balance updates.',
      ],
      [
        'Live market data',
        'WebSocket streams price updates to clients. Caffeine caches data locally, and Redis provides a shared second cache.',
      ],
    ],
    steps: [
      {
        name: 'Submit order',
        tech: 'Spring Boot',
        icon: 'api',
        detail: 'The API authenticates the request and applies a token bucket rate limit.',
      },
      {
        name: 'Match orders',
        tech: 'LMAX Disruptor',
        icon: 'activity',
        detail: 'The engine matches the best price first, breaking ties by arrival time.',
      },
      {
        name: 'Publish trade',
        tech: 'Apache Kafka',
        icon: 'events',
        detail: 'Kafka passes the trade to settlement while matching continues.',
      },
      {
        name: 'Settle trade',
        tech: 'PostgreSQL',
        icon: 'data',
        detail: 'The settlement service updates balances atomically and checks for concurrent changes.',
      },
    ],
  },
  {
    id: 'medical-platform',
    name: 'Medical Management System',
    category: 'Healthcare operations',
    icon: 'heart',
    outcome: '1,000+',
    benchmark: 'Active users',
    secondaryOutcome: '<1 s',
    secondaryBenchmark: 'P99 dashboard latency',
    summary:
      'I replaced paper files and schedules with a platform where 500+ medical staff manage clinical records and duty rosters.',
    decisions: [
      [
        'Access by role',
        'The Express API validates each JSON Web Token (JWT) and checks the staff member’s role before granting access to records or schedules.',
      ],
      [
        'Dashboard performance',
        'I cached frequently requested data in Redis to reduce repeated MySQL queries. Dashboard latency stayed below one second at the 99th percentile.',
      ],
      [
        'Deployment and handoff',
        'I packaged the backend in Docker and documented the API with Swagger so other developers could run and integrate it. Cloudinary stores uploaded files.',
      ],
    ],
    steps: [
      {
        name: 'Open roster',
        tech: 'React + TypeScript',
        icon: 'heart',
        detail: 'A staff member opens the dashboard to check the duty roster.',
      },
      {
        name: 'Check access',
        tech: 'Express + JWT',
        icon: 'api',
        detail: 'The API verifies the token and checks permission to view the schedule.',
      },
      {
        name: 'Check cache',
        tech: 'Redis',
        icon: 'events',
        detail: 'The API looks for cached dashboard data before querying the database.',
      },
      {
        name: 'Read schedule',
        tech: 'MySQL',
        icon: 'data',
        detail: 'If the data is missing from the cache, the API reads the schedule from MySQL.',
      },
    ],
  },
];
