import type { ArticleContent } from "@/types/extras";

export const dsArticles: ArticleContent[] = [
  {
    slug: "arrays-vs-linked-lists",
    title: "Arrays vs Linked Lists",
    topic: "data-structures",
    difficulty: "Beginner",
    readMinutes: 8,
    summary:
      "Understand how contiguous memory arrays compare to pointer-linked nodes so you always pick the right linear structure for fast reads or frequent edits.",
    diagram: "array-linked-list",
    diagramCaption:
      "Arrays sit side-by-side in memory for instant index lookup, while linked list nodes connect via next pointers.",
    sections: [
      {
        title: "How Arrays Store Data",
        content:
          "An array places every element right next to the previous one in a single contiguous block of memory. Because every item has the same size, calculating the address of index i takes one simple math operation: base + i × size.",
        keyPoints: [
          "Instant O(1) random access by index.",
          "Excellent CPU cache locality during sequential scans.",
          "Inserting or deleting in the middle shifts elements left or right in O(n).",
        ],
      },
      {
        title: "How Linked Lists Store Data",
        content:
          "A linked list stores each value inside a separate node alongside a pointer (reference) to the next node. Nodes can live anywhere in memory, so inserting at the head only updates two references without shifting anything.",
        keyPoints: [
          "O(1) insertion and deletion at the head (or after a known node pointer).",
          "No random index access — reaching index k requires walking k links.",
          "Extra memory per node is spent storing pointers.",
        ],
      },
      {
        title: "When to Choose Which",
        content:
          "In modern hardware, dynamic arrays (vector, ArrayList, JS Array, Python list) beat linked lists in most real-world apps thanks to cache efficiency. Reach for linked lists when building LRU caches, undo chains, or frequent head/middle splicing with held node references.",
      },
    ],
    codeNote: "Demonstrates creating a tiny linked list and traversing it alongside an array lookup.",
    code: {
      cpp: `#include <iostream>
#include <vector>

struct Node {
    int val;
    Node* next;
};

int main() {
    std::vector<int> arr = {10, 20, 30};
    std::cout << "Array[1]: " << arr[1] << '\n';

    Node c{30, nullptr};
    Node b{20, &c};
    Node a{10, &b};
    for (Node* cur = &a; cur != nullptr; cur = cur->next) {
        std::cout << cur->val << " -> ";
    }
    std::cout << "NULL\n";
}`,
      java: `class Main {
    static class Node {
        int val;
        Node next;
        Node(int v, Node n) { val = v; next = n; }
    }

    public static void main(String[] args) {
        int[] arr = {10, 20, 30};
        System.out.println("Array[1]: " + arr[1]);

        Node head = new Node(10, new Node(20, new Node(30, null)));
        for (Node cur = head; cur != null; cur = cur.next) {
            System.out.print(cur.val + " -> ");
        }
        System.out.println("null");
    }
}`,
      python: `class Node:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt

arr = [10, 20, 30]
print("Array[1]:", arr[1])

head = Node(10, Node(20, Node(30)))
cur = head
while cur:
    print(cur.val, end=" -> ")
    cur = cur.next
print("None")`,
      javascript: `const arr = [10, 20, 30];
console.log("Array[1]:", arr[1]);

const head = { val: 10, next: { val: 20, next: { val: 30, next: null } } };
let cur = head;
let out = "";
while (cur) {
  out += cur.val + " -> ";
  cur = cur.next;
}
console.log(out + "null");`,
    },
    complexity: [
      { operation: "Array access by index", best: "O(1)", average: "O(1)", worst: "O(1)", space: "O(n)" },
      { operation: "Array insert/delete middle", best: "O(n)", average: "O(n)", worst: "O(n)", space: "O(1)" },
      { operation: "Linked list head insert", best: "O(1)", average: "O(1)", worst: "O(1)", space: "O(1)" },
      { operation: "Linked list search / index", best: "O(1)", average: "O(n)", worst: "O(n)", space: "O(1)" },
    ],
    relatedSlugs: ["binary-search-trees", "binary-search-algorithm", "database-indexing"],
  },
  {
    slug: "binary-search-trees",
    title: "Binary Search Trees & Traversals",
    topic: "data-structures",
    difficulty: "Intermediate",
    readMinutes: 10,
    summary:
      "Learn how BST ordering turns sorted lookups, inserts, and range queries into fast tree walks, plus how in-order traversal produces sorted output.",
    diagram: "bst-traversal",
    diagramCaption:
      "Every left child holds values smaller than its parent, and every right child holds larger values.",
    sections: [
      {
        title: "The BST Ordering Invariant",
        content:
          "In a Binary Search Tree, every node obeys a strict rule: all keys in its left subtree are smaller, and all keys in its right subtree are larger. This lets each comparison discard half the remaining tree when balanced.",
        keyPoints: [
          "Search compares the target with the current node and steps left or right.",
          "In-order traversal (Left → Node → Right) visits all keys in ascending order.",
          "A skewed BST (inserting sorted numbers without balancing) degrades into a linked list.",
        ],
      },
      {
        title: "Three Classic Depth-First Traversals",
        content:
          "Pre-order (Node → Left → Right) helps serialize or clone trees. In-order (Left → Node → Right) outputs sorted keys. Post-order (Left → Right → Node) safely deletes children before freeing parents.",
      },
      {
        title: "Self-Balancing Trees in Practice",
        content:
          "Production libraries prevent O(n) worst-case skew using AVL trees or Red-Black trees, guaranteeing height stays O(log n) after every insert and delete.",
      },
    ],
    codeNote: "Inserts values into a BST and prints sorted output via in-order traversal.",
    code: {
      cpp: `#include <iostream>

struct Node {
    int key;
    Node* left = nullptr;
    Node* right = nullptr;
};

Node* insert(Node* root, int key) {
    if (!root) return new Node{key};
    if (key < root->key) root->left = insert(root->left, key);
    else if (key > root->key) root->right = insert(root->right, key);
    return root;
}

void inorder(Node* root) {
    if (!root) return;
    inorder(root->left);
    std::cout << root->key << " ";
    inorder(root->right);
}

int main() {
    Node* root = nullptr;
    for (int v : {40, 20, 60, 10, 30, 50, 70}) root = insert(root, v);
    inorder(root); // 10 20 30 40 50 60 70
}`,
      java: `class Main {
    static class Node {
        int key;
        Node left, right;
        Node(int k) { key = k; }
    }

    static Node insert(Node root, int key) {
        if (root == null) return new Node(key);
        if (key < root.key) root.left = insert(root.left, key);
        else if (key > root.key) root.right = insert(root.right, key);
        return root;
    }

    static void inorder(Node root) {
        if (root == null) return;
        inorder(root.left);
        System.out.print(root.key + " ");
        inorder(root.right);
    }

    public static void main(String[] args) {
        Node root = null;
        for (int v : new int[]{40, 20, 60, 10, 30, 50, 70}) root = insert(root, v);
        inorder(root);
    }
}`,
      python: `class Node:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None

def insert(root, key):
    if root is None:
        return Node(key)
    if key < root.key:
        root.left = insert(root.left, key)
    elif key > root.key:
        root.right = insert(root.right, key)
    return root

def inorder(root):
    if root:
        inorder(root.left)
        print(root.key, end=" ")
        inorder(root.right)

root = None
for v in [40, 20, 60, 10, 30, 50, 70]:
    root = insert(root, v)
inorder(root)`,
      javascript: `class Node {
  constructor(key) {
    this.key = key;
    this.left = null;
    this.right = null;
  }
}

function insert(root, key) {
  if (!root) return new Node(key);
  if (key < root.key) root.left = insert(root.left, key);
  else if (key > root.key) root.right = insert(root.right, key);
  return root;
}

function inorder(root, out = []) {
  if (!root) return out;
  inorder(root.left, out);
  out.push(root.key);
  inorder(root.right, out);
  return out;
}

let root = null;
for (const v of [40, 20, 60, 10, 30, 50, 70]) root = insert(root, v);
console.log(inorder(root).join(" "));`,
    },
    complexity: [
      { operation: "Search / Insert / Delete", best: "O(log n)", average: "O(log n)", worst: "O(n) skewed", space: "O(n)" },
      { operation: "In-order traversal", best: "O(n)", average: "O(n)", worst: "O(n)", space: "O(h) stack" },
    ],
    relatedSlugs: ["arrays-vs-linked-lists", "binary-search-algorithm", "database-indexing"],
  },
];

export const algoArticles: ArticleContent[] = [
  {
    slug: "binary-search-algorithm",
    title: "Binary Search Explained",
    topic: "algorithms",
    difficulty: "Beginner",
    readMinutes: 7,
    summary:
      "Halve your search space on every step to find targets in sorted arrays in logarithmic time — even across billions of records.",
    diagram: "binary-search",
    diagramCaption:
      "Each step compares the middle element with the target and eliminates half the remaining range.",
    sections: [
      {
        title: "Why Halving Scales So Fast",
        content:
          "Linear search inspects elements one by one (1,000,000 checks for 1M items). Binary search checks the middle and discards half each time, needing at most 20 comparisons for 1,000,000 sorted items.",
        keyPoints: [
          "Requires sorted data (or a monotonic yes/no condition).",
          "Compute mid as left + Math.floor((right - left) / 2) to prevent integer overflow.",
          "Loop while left <= right for exact target search.",
        ],
      },
      {
        title: "Beyond Plain Arrays: Search on Answer",
        content:
          "Whenever a problem says 'find the minimum speed / capacity / time where condition(x) becomes true', you can binary search the answer space directly instead of simulating every value.",
      },
    ],
    codeNote: "Iterative O(1)-space binary search returning target index or -1.",
    code: {
      cpp: `#include <iostream>
#include <vector>

int binarySearch(const std::vector<int>& nums, int target) {
    int left = 0, right = static_cast<int>(nums.size()) - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

int main() {
    std::cout << binarySearch({2, 5, 9, 14, 21, 34}, 21) << '\n'; // 4
}`,
      java: `class Main {
    static int binarySearch(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(binarySearch(new int[]{2, 5, 9, 14, 21, 34}, 21));
    }
}`,
      python: `def binary_search(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

print(binary_search([2, 5, 9, 14, 21, 34], 21))  # 4`,
      javascript: `function binarySearch(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

console.log(binarySearch([2, 5, 9, 14, 21, 34], 21)); // 4`,
    },
    complexity: [
      { operation: "Iterative binary search", best: "O(1)", average: "O(log n)", worst: "O(log n)", space: "O(1)" },
      { operation: "Recursive binary search", best: "O(1)", average: "O(log n)", worst: "O(log n)", space: "O(log n)" },
    ],
    relatedSlugs: ["sorting-fundamentals", "binary-search-trees", "arrays-vs-linked-lists"],
  },
  {
    slug: "sorting-fundamentals",
    title: "Merge Sort & Sorting Fundamentals",
    topic: "algorithms",
    difficulty: "Intermediate",
    readMinutes: 9,
    summary:
      "Compare quadratic classroom sorts with divide-and-conquer O(n log n) Merge Sort so you understand stability, memory trade-offs, and worst-case guarantees.",
    diagram: "sorting-bars",
    diagramCaption:
      "Divide-and-conquer sorting splits arrays recursively and merges ordered halves into one sorted sequence.",
    sections: [
      {
        title: "Divide and Conquer",
        content:
          "Merge Sort splits an array in half until each slice holds 1 element (already sorted by definition). It then zips adjacent sorted halves together in linear time, achieving guaranteed O(n log n) speed regardless of input order.",
        keyPoints: [
          "Stable sort: equal elements keep their original relative order.",
          "Predictable O(n log n) even on adversarial inputs.",
          "Uses O(n) auxiliary buffer space during merging.",
        ],
      },
      {
        title: "Choosing a Sort Strategy",
        content:
          "Insertion Sort is blazing fast on tiny or nearly sorted arrays. Quick Sort uses less extra RAM on average. Modern language runtimes blend them (like TimSort, combining Merge Sort and Insertion Sort) for real-world speed.",
      },
    ],
    codeNote: "Clean recursive Merge Sort returning a new sorted sequence.",
    code: {
      cpp: `#include <iostream>
#include <vector>

std::vector<int> merge(const std::vector<int>& a, const std::vector<int>& b) {
    std::vector<int> out;
    size_t i = 0, j = 0;
    while (i < a.size() && j < b.size()) {
        if (a[i] <= b[j]) out.push_back(a[i++]);
        else out.push_back(b[j++]);
    }
    while (i < a.size()) out.push_back(a[i++]);
    while (j < b.size()) out.push_back(b[j++]);
    return out;
}

std::vector<int> mergeSort(const std::vector<int>& arr) {
    if (arr.size() <= 1) return arr;
    size_t mid = arr.size() / 2;
    auto left = mergeSort({arr.begin(), arr.begin() + mid});
    auto right = mergeSort({arr.begin() + mid, arr.end()});
    return merge(left, right);
}

int main() {
    for (int x : mergeSort({38, 12, 45, 7, 29})) std::cout << x << " ";
}`,
      java: `import java.util.Arrays;

class Main {
    static int[] merge(int[] a, int[] b) {
        int[] out = new int[a.length + b.length];
        int i = 0, j = 0, k = 0;
        while (i < a.length && j < b.length) {
            out[k++] = (a[i] <= b[j]) ? a[i++] : b[j++];
        }
        while (i < a.length) out[k++] = a[i++];
        while (j < b.length) out[k++] = b[j++];
        return out;
    }

    static int[] mergeSort(int[] arr) {
        if (arr.length <= 1) return arr;
        int mid = arr.length / 2;
        return merge(
            mergeSort(Arrays.copyOfRange(arr, 0, mid)),
            mergeSort(Arrays.copyOfRange(arr, mid, arr.length))
        );
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(mergeSort(new int[]{38, 12, 45, 7, 29})));
    }
}`,
      python: `def merge(a, b):
    out, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i]); i += 1
        else:
            out.append(b[j]); j += 1
    return out + a[i:] + b[j:]

def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    return merge(merge_sort(arr[:mid]), merge_sort(arr[mid:]))

print(merge_sort([38, 12, 45, 7, 29]))`,
      javascript: `function merge(a, b) {
  const out = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    out.push(a[i] <= b[j] ? a[i++] : b[j++]);
  }
  return out.concat(a.slice(i), b.slice(j));
}

function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid)));
}

console.log(mergeSort([38, 12, 45, 7, 29]));`,
    },
    complexity: [
      { operation: "Merge Sort", best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)", space: "O(n)" },
      { operation: "Quick Sort (avg)", best: "O(n log n)", average: "O(n log n)", worst: "O(n²)", space: "O(log n)" },
      { operation: "Insertion Sort", best: "O(n)", average: "O(n²)", worst: "O(n²)", space: "O(1)" },
    ],
    relatedSlugs: ["binary-search-algorithm", "arrays-vs-linked-lists", "binary-search-trees"],
  },
];

export const oopArticles: ArticleContent[] = [
  {
    slug: "four-pillars-of-oop",
    title: "The Four Pillars of OOP",
    topic: "oop",
    difficulty: "Beginner",
    readMinutes: 8,
    summary:
      "Master Encapsulation, Abstraction, Inheritance, and Polymorphism with practical payment/notification examples across four languages.",
    diagram: "oop-pillars",
    diagramCaption:
      "Encapsulation protects state, Abstraction hides details, Inheritance shares contracts, and Polymorphism swaps implementations cleanly.",
    sections: [
      {
        title: "Encapsulation & Abstraction",
        content:
          "Encapsulation bundles data and the methods allowed to mutate it together while hiding internal fields from arbitrary edits. Abstraction exposes only a clean high-level contract so callers never depend on messy internal mechanics.",
      },
      {
        title: "Inheritance & Polymorphism",
        content:
          "Inheritance lets a specialized class reuse shared base behavior (prefer composition when relationships are not truly 'is-a'). Polymorphism allows calling code to invoke one shared method name — like notify() — while each concrete object runs its own tailored logic.",
        keyPoints: [
          "Favor composition over deep inheritance chains.",
          "Depend on interfaces/abstract contracts to swap features easily.",
          "Keep classes cohesive with a single clear responsibility.",
        ],
      },
    ],
    codeNote: "Polymorphic notifier dispatch using one shared interface across all four languages.",
    code: {
      cpp: `#include <iostream>
#include <memory>
#include <vector>

struct Notifier {
    virtual void send(const std::string& msg) const = 0;
    virtual ~Notifier() = default;
};

struct EmailNotifier : Notifier {
    void send(const std::string& msg) const override {
        std::cout << "[Email] " << msg << '\n';
    }
};

struct SmsNotifier : Notifier {
    void send(const std::string& msg) const override {
        std::cout << "[SMS] " << msg << '\n';
    }
};

int main() {
    std::vector<std::unique_ptr<Notifier>> channels;
    channels.push_back(std::make_unique<EmailNotifier>());
    channels.push_back(std::make_unique<SmsNotifier>());
    for (const auto& ch : channels) ch->send("Lesson complete!");
}`,
      java: `import java.util.List;

interface Notifier {
    void send(String msg);
}

class EmailNotifier implements Notifier {
    public void send(String msg) { System.out.println("[Email] " + msg); }
}

class SmsNotifier implements Notifier {
    public void send(String msg) { System.out.println("[SMS] " + msg); }
}

class Main {
    public static void main(String[] args) {
        List<Notifier> channels = List.of(new EmailNotifier(), new SmsNotifier());
        for (Notifier ch : channels) ch.send("Lesson complete!");
    }
}`,
      python: `from abc import ABC, abstractmethod

class Notifier(ABC):
    @abstractmethod
    def send(self, msg: str) -> None: ...

class EmailNotifier(Notifier):
    def send(self, msg: str) -> None:
        print(f"[Email] {msg}")

class SmsNotifier(Notifier):
    def send(self, msg: str) -> None:
        print(f"[SMS] {msg}")

for channel in [EmailNotifier(), SmsNotifier()]:
    channel.send("Lesson complete!")`,
      javascript: `class EmailNotifier {
  send(msg) { console.log("[Email]", msg); }
}

class SmsNotifier {
  send(msg) { console.log("[SMS]", msg); }
}

const channels = [new EmailNotifier(), new SmsNotifier()];
for (const channel of channels) {
  channel.send("Lesson complete!");
}`,
    },
    complexity: [
      { operation: "Virtual/dynamic dispatch", best: "O(1)", average: "O(1)", worst: "O(1)", space: "O(1)" },
    ],
    relatedSlugs: ["essential-design-patterns", "load-balancing-scaling"],
  },
  {
    slug: "essential-design-patterns",
    title: "Essential Design Patterns",
    topic: "oop",
    difficulty: "Intermediate",
    readMinutes: 9,
    summary:
      "Learn Strategy, Factory, and Observer — three practical patterns that keep growing codebases flexible without adding over-engineering.",
    diagram: "design-patterns",
    diagramCaption:
      "The Strategy pattern lets a context swap interchangeable algorithms at runtime cleanly.",
    sections: [
      {
        title: "Strategy Pattern",
        content:
          "Replace fragile growing if/else blocks with interchangeable strategy objects sharing a tiny interface. Shipping rates, discount rules, and compression methods all fit Strategy naturally.",
      },
      {
        title: "Factory & Observer",
        content:
          "A Factory centralizes object creation when choosing concrete subclasses from configuration. Observer lets subscribers react cleanly when state changes (like timers, UI updates, or event buses) without tight coupling.",
      },
    ],
    codeNote: "Strategy pattern switching discount calculators cleanly at runtime.",
    code: {
      cpp: `#include <functional>
#include <iostream>

using Discount = std::function<double(double)>;

double checkout(double price, const Discount& strategy) {
    return strategy(price);
}

int main() {
    auto flat10 = [](double p) { return std::max(0.0, p - 10.0); };
    auto pct20 = [](double p) { return p * 0.80; };
    std::cout << checkout(100, flat10) << ", " << checkout(100, pct20) << '\n';
}`,
      java: `import java.util.function.DoubleUnaryOperator;

class Main {
    static double checkout(double price, DoubleUnaryOperator strategy) {
        return strategy.applyAsDouble(price);
    }

    public static void main(String[] args) {
        DoubleUnaryOperator flat10 = p -> Math.max(0.0, p - 10.0);
        DoubleUnaryOperator pct20 = p -> p * 0.80;
        System.out.println(checkout(100, flat10) + ", " + checkout(100, pct20));
    }
}`,
      python: `def checkout(price: float, strategy) -> float:
    return strategy(price)

flat_10 = lambda p: max(0.0, p - 10.0)
pct_20 = lambda p: p * 0.80

print(checkout(100, flat_10), checkout(100, pct_20))`,
      javascript: `function checkout(price, strategy) {
  return strategy(price);
}

const flat10 = (p) => Math.max(0, p - 10);
const pct20 = (p) => p * 0.8;

console.log(checkout(100, flat10), checkout(100, pct20));`,
    },
    complexity: [
      { operation: "Strategy execution", best: "O(1)", average: "O(1)", worst: "O(1)", space: "O(1)" },
    ],
    relatedSlugs: ["four-pillars-of-oop", "caching-strategies"],
  },
];

export const dbmsArticles: ArticleContent[] = [
  {
    slug: "acid-transactions",
    title: "ACID Transactions in DBMS",
    topic: "dbms",
    difficulty: "Intermediate",
    readMinutes: 8,
    summary:
      "See how Atomicity, Consistency, Isolation, and Durability prevent corrupted balances and half-finished writes during crashes or concurrency.",
    diagram: "acid-flow",
    diagramCaption:
      "A transaction executes all steps together: either every change commits permanently or everything rolls back safely.",
    sections: [
      {
        title: "Breaking Down ACID",
        content:
          "Atomicity guarantees all-or-nothing execution. Consistency enforces every schema rule and constraint. Isolation ensures overlapping transactions do not see dirty half-written states. Durability persists committed writes to disk logs so power loss cannot erase them.",
      },
      {
        title: "Isolation Levels & Trade-offs",
        content:
          "Read Committed stops dirty reads with high concurrency. Repeatable Read preserves consistent snapshots. Serializable behaves as if transactions ran one by one, trading throughput for maximum strictness.",
      },
    ],
    codeNote: "Simulates atomic transfer logic with rollback on insufficient funds.",
    code: {
      cpp: `#include <iostream>
#include <stdexcept>

struct Account { double balance; };

void transfer(Account& from, Account& to, double amount) {
    double prevFrom = from.balance, prevTo = to.balance;
    try {
        if (amount <= 0 || from.balance < amount) throw std::runtime_error("Insufficient funds");
        from.balance -= amount;
        to.balance += amount;
    } catch (...) {
        from.balance = prevFrom;
        to.balance = prevTo;
        throw;
    }
}

int main() {
    Account a{100}, b{50};
    transfer(a, b, 30);
    std::cout << a.balance << " / " << b.balance << '\n';
}`,
      java: `class Main {
    static class Account {
        double balance;
        Account(double b) { balance = b; }
    }

    static void transfer(Account from, Account to, double amount) {
        double prevFrom = from.balance, prevTo = to.balance;
        try {
            if (amount <= 0 || from.balance < amount) throw new IllegalStateException("Insufficient funds");
            from.balance -= amount;
            to.balance += amount;
        } catch (RuntimeException e) {
            from.balance = prevFrom;
            to.balance = prevTo;
            throw e;
        }
    }

    public static void main(String[] args) {
        Account a = new Account(100), b = new Account(50);
        transfer(a, b, 30);
        System.out.println(a.balance + " / " + b.balance);
    }
}`,
      python: `def transfer(src: dict, dst: dict, amount: float) -> None:
    snap_src, snap_dst = src["balance"], dst["balance"]
    try:
        if amount <= 0 or src["balance"] < amount:
            raise ValueError("Insufficient funds")
        src["balance"] -= amount
        dst["balance"] += amount
    except Exception:
        src["balance"], dst["balance"] = snap_src, snap_dst
        raise

a, b = {"balance": 100.0}, {"balance": 50.0}
transfer(a, b, 30)
print(a["balance"], "/", b["balance"])`,
      javascript: `function transfer(from, to, amount) {
  const prevFrom = from.balance;
  const prevTo = to.balance;
  try {
    if (amount <= 0 || from.balance < amount) {
      throw new Error("Insufficient funds");
    }
    from.balance -= amount;
    to.balance += amount;
  } catch (err) {
    from.balance = prevFrom;
    to.balance = prevTo;
    throw err;
  }
}

const a = { balance: 100 }, b = { balance: 50 };
transfer(a, b, 30);
console.log(a.balance, "/", b.balance);`,
    },
    complexity: [
      { operation: "Commit / Rollback (WAL)", best: "O(1)", average: "O(k changes)", worst: "O(k changes)", space: "O(k) log" },
    ],
    relatedSlugs: ["database-indexing", "caching-strategies", "process-lifecycle"],
  },
  {
    slug: "database-indexing",
    title: "Database Indexing & B-Trees",
    topic: "dbms",
    difficulty: "Intermediate",
    readMinutes: 9,
    summary:
      "Understand how B-Tree and hash indexes turn slow full-table scans into millisecond lookups — and the write overhead trade-offs to watch.",
    diagram: "database-indexing",
    diagramCaption:
      "A B-Tree routes range and equality queries through balanced shallow pages instead of scanning every row.",
    sections: [
      {
        title: "Why Full Table Scans Stall",
        content:
          "Without an index, finding one email among 10 million rows forces the database to read every disk page. A B-Tree keeps sorted keys inside wide balanced nodes so 10 million rows sit just 3–4 page hops deep.",
        keyPoints: [
          "Index columns used frequently in WHERE, JOIN ON, and ORDER BY.",
          "Remember every extra index slightly slows INSERT, UPDATE, and DELETE.",
          "Covering indexes avoid bouncing back to the main table heap.",
        ],
      },
      {
        title: "Hash vs B-Tree Indexes",
        content:
          "Hash indexes handle exact equality (=) only. B-Tree indexes handle equality, sorting, prefix LIKE 'abc%', and range queries (BETWEEN, >, <), making them the versatile default.",
      },
    ],
    codeNote: "Illustrates how an in-memory map mimics a hash index for O(1) exact lookups.",
    code: {
      cpp: `#include <iostream>
#include <string>
#include <unordered_map>

int main() {
    std::unordered_map<std::string, int> emailIndex = {
        {"one@example.com", 101},
        {"two@example.com", 102},
    };
    if (auto it = emailIndex.find("two@example.com"); it != emailIndex.end()) {
        std::cout << "Found row ID: " << it->second << '\n';
    }
}`,
      java: `import java.util.Map;

class Main {
    public static void main(String[] args) {
        Map<String, Integer> emailIndex = Map.of(
            "one@example.com", 101,
            "two@example.com", 102
        );
        System.out.println("Found row ID: " + emailIndex.get("two@example.com"));
    }
}`,
      python: `email_index = {
    "one@example.com": 101,
    "two@example.com": 102,
}
print("Found row ID:", email_index.get("two@example.com"))`,
      javascript: `const emailIndex = new Map([
  ["one@example.com", 101],
  ["two@example.com", 102],
]);
console.log("Found row ID:", emailIndex.get("two@example.com"));`,
    },
    complexity: [
      { operation: "B-Tree lookup / insert", best: "O(log n)", average: "O(log n)", worst: "O(log n)", space: "O(n)" },
      { operation: "Hash index equality", best: "O(1)", average: "O(1)", worst: "O(n) rare", space: "O(n)" },
      { operation: "Full table scan", best: "O(1) match first", average: "O(n)", worst: "O(n)", space: "O(1)" },
    ],
    relatedSlugs: ["acid-transactions", "binary-search-trees", "caching-strategies"],
  },
];
