import type { ArticleContent } from "@/types/extras";

export const osArticles: ArticleContent[] = [
  {
    slug: "process-lifecycle",
    title: "Process States & Context Switching",
    topic: "operating-systems",
    difficulty: "Beginner",
    readMinutes: 7,
    summary:
      "Follow a program from creation through Ready, Running, Waiting, and Terminated states — and see why excessive context switching hurts throughput.",
    diagram: "process-states",
    diagramCaption:
      "The OS scheduler moves processes across five core states as CPU time and I/O events occur.",
    sections: [
      {
        title: "Five Core Process States",
        content:
          "A process starts in New while memory is allocated, enters Ready waiting for a CPU core, executes inside Running, moves to Waiting during slow disk or network I/O, and releases all resources in Terminated.",
        keyPoints: [
          "Only one process runs per CPU core at any instant.",
          "Waiting processes yield the CPU so other tasks stay responsive.",
          "The Process Control Block (PCB) stores registers, priority, and memory pointers.",
        ],
      },
      {
        title: "Cost of Context Switching",
        content:
          "Saving one process's registers and restoring another's also invalidates warm CPU caches. Threads inside the same process share address space, making thread switches cheaper than full process switches.",
      },
    ],
    codeNote: "Simulates stepping a process cleanly across lifecycle states.",
    code: {
      cpp: `#include <iostream>
#include <vector>

int main() {
    std::vector<const char*> states = {"NEW", "READY", "RUNNING", "WAITING", "READY", "RUNNING", "TERMINATED"};
    for (auto s : states) std::cout << s << " -> ";
    std::cout << "DONE\n";
}`,
      java: `class Main {
    public static void main(String[] args) {
        String[] states = {"NEW", "READY", "RUNNING", "WAITING", "READY", "RUNNING", "TERMINATED"};
        System.out.println(String.join(" -> ", states));
    }
}`,
      python: `states = ["NEW", "READY", "RUNNING", "WAITING", "READY", "RUNNING", "TERMINATED"]
print(" -> ".join(states))`,
      javascript: `const states = ["NEW", "READY", "RUNNING", "WAITING", "READY", "RUNNING", "TERMINATED"];
console.log(states.join(" -> "));`,
    },
    complexity: [
      { operation: "State transition (queue op)", best: "O(1)", average: "O(1)", worst: "O(1)", space: "O(p) PCBs" },
    ],
    relatedSlugs: ["cpu-scheduling", "acid-transactions", "http-request-lifecycle"],
  },
  {
    slug: "cpu-scheduling",
    title: "CPU Scheduling & Round Robin",
    topic: "operating-systems",
    difficulty: "Intermediate",
    readMinutes: 9,
    summary:
      "Compare First-Come First-Served, Shortest Job First, and Round Robin time slicing to balance fairness, throughput, and response time.",
    diagram: "cpu-scheduling",
    diagramCaption:
      "Round Robin grants each ready process a fixed time quantum so interactive apps stay snappy.",
    sections: [
      {
        title: "Round Robin Time Quantum",
        content:
          "Interactive operating systems give each ready task a small time slice (quantum). If it does not finish in time, it preempts to the back of the queue so short user tasks never starve behind long batch jobs.",
        keyPoints: [
          "Too large a quantum behaves like slow FCFS.",
          "Too tiny a quantum wastes CPU cycles on context switches.",
          "Real schedulers blend priorities with dynamic aging to prevent starvation.",
        ],
      },
      {
        title: "Key Metrics to Track",
        content:
          "Turnaround time measures total time from arrival to completion. Waiting time tracks time spent sitting in the Ready queue. Response time tracks delay until the first CPU slice runs.",
      },
    ],
    codeNote: "Simulates Round Robin execution order with a fixed time quantum.",
    code: {
      cpp: `#include <iostream>
#include <queue>

struct Task { const char* name; int remaining; };

int main() {
    std::queue<Task> q;
    q.push({"P1", 5}); q.push({"P2", 3}); q.push({"P3", 2});
    int quantum = 2, t = 0;
    while (!q.empty()) {
        Task cur = q.front(); q.pop();
        int slice = std::min(quantum, cur.remaining);
        t += slice; cur.remaining -= slice;
        std::cout << cur.name << " ran " << slice << "u (t=" << t << ")\n";
        if (cur.remaining > 0) q.push(cur);
    }
}`,
      java: `import java.util.*;

class Main {
    record Task(String name, int rem) {}
    public static void main(String[] args) {
        Queue<Task> q = new ArrayDeque<>(List.of(new Task("P1", 5), new Task("P2", 3), new Task("P3", 2)));
        int quantum = 2, t = 0;
        while (!q.isEmpty()) {
            Task cur = q.poll();
            int slice = Math.min(quantum, cur.rem());
            t += slice;
            System.out.println(cur.name() + " ran " + slice + "u (t=" + t + ")");
            if (cur.rem() > slice) q.add(new Task(cur.name(), cur.rem() - slice));
        }
    }
}`,
      python: `from collections import deque

q = deque([("P1", 5), ("P2", 3), ("P3", 2)])
quantum, t = 2, 0
while q:
    name, rem = q.popleft()
    slice_t = min(quantum, rem)
    t += slice_t
    print(f"{name} ran {slice_t}u (t={t})")
    if rem > slice_t:
        q.append((name, rem - slice_t))`,
      javascript: `const q = [{ name: "P1", rem: 5 }, { name: "P2", rem: 3 }, { name: "P3", rem: 2 }];
const quantum = 2;
let t = 0;
while (q.length) {
  const cur = q.shift();
  const slice = Math.min(quantum, cur.rem);
  t += slice;
  cur.rem -= slice;
  console.log(\`\${cur.name} ran \${slice}u (t=\${t})\`);
  if (cur.rem > 0) q.push(cur);
}`,
    },
    complexity: [
      { operation: "Round Robin queue step", best: "O(1)", average: "O(1)", worst: "O(1)", space: "O(n) tasks" },
    ],
    relatedSlugs: ["process-lifecycle", "load-balancing-scaling"],
  },
];

export const networkArticles: ArticleContent[] = [
  {
    slug: "tcp-three-way-handshake",
    title: "TCP Three-Way Handshake",
    topic: "computer-networks",
    difficulty: "Beginner",
    readMinutes: 7,
    summary:
      "Learn how SYN, SYN-ACK, and ACK establish a reliable, ordered connection before a single HTTP byte travels across the network.",
    diagram: "tcp-handshake",
    diagramCaption:
      "Client and server synchronize starting sequence numbers in 1.5 round-trips before data exchange begins.",
    sections: [
      {
        title: "Why Three Steps?",
        content:
          "TCP guarantees reliable, ordered delivery. Both sides must confirm they can send AND receive packets and agree on initial sequence numbers (ISN). SYN initiates, SYN-ACK acknowledges and proposes the server's sequence, and ACK completes the connection.",
        keyPoints: [
          "Adds 1 round-trip time (RTT) of latency before sending data.",
          "TLS encryption runs right after TCP (adding 1–2 extra RTTs on older TLS versions).",
          "Keep-Alive pools reuse open TCP connections to skip repeating handshakes.",
        ],
      },
      {
        title: "Closing Gracefully",
        content:
          "Teardown uses a four-step FIN/ACK exchange because each side closes its sending stream independently, ensuring buffered bytes finish arriving.",
      },
    ],
    codeNote: "Models the three-way handshake state exchange cleanly.",
    code: {
      cpp: `#include <iostream>
#include <utility>
#include <vector>

int main() {
    std::vector<std::pair<const char*, const char*>> steps = {
        {"Client -> Server", "SYN (seq=100)"},
        {"Server -> Client", "SYN-ACK (seq=300, ack=101)"},
        {"Client -> Server", "ACK (ack=301) [ESTABLISHED]"},
    };
    for (const auto& [dir, msg] : steps) std::cout << dir << ": " << msg << '\n';
}`,
      java: `class Main {
    public static void main(String[] args) {
        String[] steps = {
            "Client -> Server: SYN (seq=100)",
            "Server -> Client: SYN-ACK (seq=300, ack=101)",
            "Client -> Server: ACK (ack=301) [ESTABLISHED]"
        };
        for (String s : steps) System.out.println(s);
    }
}`,
      python: `steps = [
    ("Client -> Server", "SYN (seq=100)"),
    ("Server -> Client", "SYN-ACK (seq=300, ack=101)"),
    ("Client -> Server", "ACK (ack=301) [ESTABLISHED]"),
]
for direction, msg in steps:
    print(f"{direction}: {msg}")`,
      javascript: `const steps = [
  ["Client -> Server", "SYN (seq=100)"],
  ["Server -> Client", "SYN-ACK (seq=300, ack=101)"],
  ["Client -> Server", "ACK (ack=301) [ESTABLISHED]"],
];
for (const [dir, msg] of steps) console.log(\`\${dir}: \${msg}\`);`,
    },
    complexity: [
      { operation: "Handshake round-trips", best: "1 RTT", average: "1 RTT", worst: "Timeout/retry", space: "O(1) TCB" },
    ],
    relatedSlugs: ["http-request-lifecycle", "load-balancing-scaling"],
  },
  {
    slug: "http-request-lifecycle",
    title: "HTTP Request Lifecycle",
    topic: "computer-networks",
    difficulty: "Beginner",
    readMinutes: 8,
    summary:
      "Trace every step from typing a URL to seeing pixels: DNS lookup, TCP/TLS handshake, HTTP routing, caching headers, and status codes.",
    diagram: "http-lifecycle",
    diagramCaption:
      "A single page visit coordinates DNS, secure transport, edge/origin caching, and browser rendering.",
    sections: [
      {
        title: "From Domain Name to IP",
        content:
          "First the browser checks local DNS cache, then asks a recursive resolver to translate the hostname into an IP address. After TCP and TLS handshakes succeed, it sends an HTTP request with method, path, headers, and optional body.",
      },
      {
        title: "Status Codes & Caching",
        content:
          "2xx means success, 3xx redirects or cache revalidation (304 Not Modified), 4xx signals client errors (400/401/404), and 5xx signals server failures. Cache-Control and ETag headers eliminate redundant downloads.",
      },
    ],
    codeNote: "Parses an HTTP status code into its standard category label.",
    code: {
      cpp: `#include <iostream>
#include <string>

std::string classify(int code) {
    if (code >= 200 && code < 300) return "Success";
    if (code >= 300 && code < 400) return "Redirect / Cache";
    if (code >= 400 && code < 500) return "Client Error";
    if (code >= 500 && code < 600) return "Server Error";
    return "Other";
}

int main() { std::cout << classify(304) << ", " << classify(404) << '\n'; }`,
      java: `class Main {
    static String classify(int code) {
        return switch (code / 100) {
            case 2 -> "Success";
            case 3 -> "Redirect / Cache";
            case 4 -> "Client Error";
            case 5 -> "Server Error";
            default -> "Other";
        };
    }
    public static void main(String[] args) { System.out.println(classify(304) + ", " + classify(404)); }
}`,
      python: `def classify(code: int) -> str:
    return {2: "Success", 3: "Redirect / Cache", 4: "Client Error", 5: "Server Error"}.get(code // 100, "Other")

print(classify(304), classify(404))`,
      javascript: `function classify(code) {
  const group = Math.floor(code / 100);
  return { 2: "Success", 3: "Redirect / Cache", 4: "Client Error", 5: "Server Error" }[group] ?? "Other";
}
console.log(classify(304), classify(404));`,
    },
    complexity: [
      { operation: "Status lookup", best: "O(1)", average: "O(1)", worst: "O(1)", space: "O(1)" },
    ],
    relatedSlugs: ["tcp-three-way-handshake", "caching-strategies", "load-balancing-scaling"],
  },
];

export const systemDesignArticles: ArticleContent[] = [
  {
    slug: "load-balancing-scaling",
    title: "Load Balancing & Horizontal Scaling",
    topic: "system-design",
    difficulty: "Intermediate",
    readMinutes: 9,
    summary:
      "Scale web traffic smoothly across fleets of stateless servers using round-robin, least-connections, health checks, and consistent hashing.",
    diagram: "load-balancer",
    diagramCaption:
      "A load balancer distributes incoming requests only across healthy backend nodes.",
    sections: [
      {
        title: "Vertical vs Horizontal Scaling",
        content:
          "Vertical scaling buys a bigger machine (simple, but hits hardware limits and creates a single point of failure). Horizontal scaling adds more identical stateless servers behind a load balancer for fault tolerance and elastic capacity.",
        keyPoints: [
          "Keep web servers stateless (store sessions externally) so any node can handle any request.",
          "Configure active health checks to pull failing nodes out automatically.",
          "Use Least Connections when request durations vary widely.",
        ],
      },
      {
        title: "Core Routing Algorithms",
        content:
          "Round Robin cycles evenly through healthy servers. Weighted Round Robin assigns more traffic to stronger hardware. Consistent Hashing maps keys consistently across cache/shard nodes so adding a node moves minimal keys.",
      },
    ],
    codeNote: "Implements simple Round Robin backend selection skipping unhealthy nodes.",
    code: {
      cpp: `#include <iostream>
#include <vector>

struct Node { const char* name; bool healthy; };

int main() {
    std::vector<Node> nodes = {{"S1", true}, {"S2", false}, {"S3", true}};
    size_t idx = 0;
    for (int req = 1; req <= 4; req++) {
        while (!nodes[idx % nodes.size()].healthy) idx++;
        std::cout << "Req " << req << " -> " << nodes[idx % nodes.size()].name << '\n';
        idx++;
    }
}`,
      java: `class Main {
    record Node(String name, boolean healthy) {}
    public static void main(String[] args) {
        Node[] nodes = {new Node("S1", true), new Node("S2", false), new Node("S3", true)};
        int idx = 0;
        for (int req = 1; req <= 4; req++) {
            while (!nodes[idx % nodes.length].healthy()) idx++;
            System.out.println("Req " + req + " -> " + nodes[idx % nodes.length].name());
            idx++;
        }
    }
}`,
      python: `nodes = [("S1", True), ("S2", False), ("S3", True)]
idx = 0
for req in range(1, 5):
    while not nodes[idx % len(nodes)][1]:
        idx += 1
    print(f"Req {req} -> {nodes[idx % len(nodes)][0]}")
    idx += 1`,
      javascript: `const nodes = [{ name: "S1", ok: true }, { name: "S2", ok: false }, { name: "S3", ok: true }];
let idx = 0;
for (let req = 1; req <= 4; req++) {
  while (!nodes[idx % nodes.length].ok) idx++;
  console.log(\`Req \${req} -> \${nodes[idx % nodes.length].name}\`);
  idx++;
}`,
    },
    complexity: [
      { operation: "Next healthy node (RR)", best: "O(1)", average: "O(1)", worst: "O(k) nodes", space: "O(k)" },
    ],
    relatedSlugs: ["caching-strategies", "cpu-scheduling", "http-request-lifecycle"],
  },
  {
    slug: "caching-strategies",
    title: "Caching Strategies & LRU",
    topic: "system-design",
    difficulty: "Intermediate",
    readMinutes: 9,
    summary:
      "Cut database load and cut latency by 10x with cache-aside reads, TTL expiration, invalidation habits, and LRU eviction.",
    diagram: "cache-aside",
    diagramCaption:
      "In Cache-Aside, apps check fast memory first, fall back to the database on a miss, and store the result with a TTL.",
    sections: [
      {
        title: "Cache-Aside (Lazy Loading)",
        content:
          "Read requests check the cache first. On a hit, return instantly. On a miss, fetch from the database, save into cache with an expiration TTL, and return. This ensures only frequently requested keys occupy memory.",
        keyPoints: [
          "Always attach a TTL so stale keys eventually expire safely.",
          "Invalidate cache keys after writes to avoid serving outdated data.",
          "Guard against cache stampedes (many misses hitting DB simultaneously).",
        ],
      },
      {
        title: "Eviction Policies",
        content:
          "LRU (Least Recently Used) drops the item unused for the longest time — great for recency-skewed traffic. LFU drops the least frequently accessed item. Combine bounded sizes with hit-rate metrics.",
      },
    ],
    codeNote: "Minimal O(1) LRU cache concept using ordered map insertion order.",
    code: {
      cpp: `#include <iostream>
#include <list>
#include <unordered_map>

struct LRUCache {
    size_t cap;
    std::list<std::pair<int, int>> order;
    std::unordered_map<int, decltype(order)::iterator> map;
    explicit LRUCache(size_t c) : cap(c) {}
    int get(int k) {
        auto it = map.find(k);
        if (it == map.end()) return -1;
        order.splice(order.begin(), order, it->second);
        return it->second->second;
    }
    void put(int k, int v) {
        if (map.count(k)) { map[k]->second = v; get(k); return; }
        if (order.size() == cap) { map.erase(order.back().first); order.pop_back(); }
        order.emplace_front(k, v);
        map[k] = order.begin();
    }
};

int main() {
    LRUCache c(2); c.put(1, 10); c.put(2, 20); std::cout << c.get(1) << '\n';
}`,
      java: `import java.util.*;

class Main {
    static class LRUCache<K, V> extends LinkedHashMap<K, V> {
        private final int cap;
        LRUCache(int cap) { super(cap, 0.75f, true); this.cap = cap; }
        protected boolean removeEldestEntry(Map.Entry<K, V> e) { return size() > cap; }
    }
    public static void main(String[] args) {
        var cache = new LRUCache<String, Integer>(2);
        cache.put("a", 1); cache.put("b", 2); cache.get("a"); cache.put("c", 3);
        System.out.println(cache.keySet()); // [a, c]
    }
}`,
      python: `from collections import OrderedDict

class LRUCache:
    def __init__(self, cap: int):
        self.cap = cap
        self.data = OrderedDict()

    def get(self, key):
        if key not in self.data: return None
        self.data.move_to_end(key)
        return self.data[key]

    def put(self, key, val):
        self.data[key] = val
        self.data.move_to_end(key)
        if len(self.data) > self.cap:
            self.data.popitem(last=False)

c = LRUCache(2); c.put("a", 1); c.put("b", 2); c.get("a"); c.put("c", 3)
print(list(c.data.keys()))`,
      javascript: `class LRUCache {
  constructor(cap) { this.cap = cap; this.map = new Map(); }
  get(key) {
    if (!this.map.has(key)) return -1;
    const val = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, val);
    return val;
  }
  put(key, val) {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, val);
    if (this.map.size > this.cap) {
      this.map.delete(this.map.keys().next().value);
    }
  }
}

const c = new LRUCache(2);
c.put("a", 1); c.put("b", 2); c.get("a"); c.put("c", 3);
console.log([...c.map.keys()]); // ["a", "c"]`,
    },
    complexity: [
      { operation: "LRU get / put", best: "O(1)", average: "O(1)", worst: "O(1)", space: "O(capacity)" },
    ],
    relatedSlugs: ["load-balancing-scaling", "database-indexing", "acid-transactions"],
  },
];

export const aptitudeArticles: ArticleContent[] = [
  {
    slug: "time-speed-distance",
    title: "Time, Speed & Distance Shortcuts",
    topic: "aptitude",
    difficulty: "Beginner",
    readMinutes: 6,
    summary:
      "Solve placement and reasoning questions faster with unit conversion tricks, average speed harmonic formulas, and relative speed rules.",
    diagram: "time-speed-distance",
    diagramCaption:
      "Cover the variable you want to solve: Distance = Speed × Time, Speed = Distance / Time, Time = Distance / Speed.",
    sections: [
      {
        title: "Core Formula & Unit Conversion",
        content:
          "Distance = Speed × Time. Convert km/h to m/s by multiplying by 5/18, and convert m/s back to km/h by multiplying by 18/5.",
        keyPoints: [
          "Same direction relative speed = |S1 − S2|.",
          "Opposite direction relative speed = S1 + S2.",
          "Equal-distance round-trip average speed = (2 × S1 × S2) / (S1 + S2).",
        ],
      },
      {
        title: "Common Exam Trap",
        content:
          "Never average two speeds directly with (S1 + S2) / 2 unless you traveled for equal durations. For equal distances, slower speed takes more time, pulling the true average lower.",
      },
    ],
    codeNote: "Calculates exact round-trip average speed using the harmonic mean formula.",
    code: {
      cpp: `#include <iostream>
int main() {
    double s1 = 60.0, s2 = 40.0;
    double avg = (2.0 * s1 * s2) / (s1 + s2);
    std::cout << "Average speed: " << avg << " km/h\n"; // 48
}`,
      java: `class Main {
    public static void main(String[] args) {
        double s1 = 60.0, s2 = 40.0;
        double avg = (2.0 * s1 * s2) / (s1 + s2);
        System.out.println("Average speed: " + avg + " km/h");
    }
}`,
      python: `s1, s2 = 60.0, 40.0
avg = (2 * s1 * s2) / (s1 + s2)
print(f"Average speed: {avg:.1f} km/h")  # 48.0`,
      javascript: `const s1 = 60, s2 = 40;
const avg = (2 * s1 * s2) / (s1 + s2);
console.log(\`Average speed: \${avg} km/h\`); // 48`,
    },
    complexity: [
      { operation: "Closed-form formula", best: "O(1)", average: "O(1)", worst: "O(1)", space: "O(1)" },
    ],
    relatedSlugs: ["probability-fundamentals", "binary-search-algorithm"],
  },
  {
    slug: "probability-fundamentals",
    title: "Probability & Counting Essentials",
    topic: "aptitude",
    difficulty: "Beginner",
    readMinutes: 7,
    summary:
      "Master sample spaces, independent events, complementary probability (1 − P), and combinations with clean worked examples.",
    diagram: "probability-tree",
    diagramCaption:
      "Multiply probabilities along branches and add mutually exclusive outcomes at the leaves.",
    sections: [
      {
        title: "The Complement Shortcut",
        content:
          "Many 'at least one' problems shrink into one subtraction: P(at least one) = 1 − P(none). For example, the chance of seeing at least one Head in 3 coin tosses is 1 − (1/2)³ = 7/8.",
        keyPoints: [
          "Always verify whether events are independent or drawn without replacement.",
          "P(A or B) = P(A) + P(B) − P(A and B).",
          "Use combinations nCr when order does not matter.",
        ],
      },
    ],
    codeNote: "Computes probability of getting at least one success across n independent trials.",
    code: {
      cpp: `#include <cmath>
#include <iostream>
int main() {
    double p = 0.5; int n = 3;
    std::cout << "At least one: " << (1.0 - std::pow(1.0 - p, n)) << '\n';
}`,
      java: `class Main {
    public static void main(String[] args) {
        double p = 0.5; int n = 3;
        System.out.println("At least one: " + (1.0 - Math.pow(1.0 - p, n)));
    }
}`,
      python: `p, n = 0.5, 3
print("At least one:", 1.0 - (1.0 - p) ** n)  # 0.875`,
      javascript: `const p = 0.5, n = 3;
console.log("At least one:", 1 - Math.pow(1 - p, n)); // 0.875`,
    },
    complexity: [
      { operation: "Closed-form power", best: "O(log n)", average: "O(log n)", worst: "O(log n)", space: "O(1)" },
    ],
    relatedSlugs: ["time-speed-distance", "sorting-fundamentals"],
  },
];
