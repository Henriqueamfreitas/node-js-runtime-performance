# Node.js Runtime & Performance

**Learner:** Henrique · **Level:** working Mid → Strong Mid backend depth  
**Version:** 1.0 · 2 December 2026  
**Target:** 5 weeks, approximately 21–23 hours; mastery, not elapsed time, determines completion.  
**Status:** Not started. This is the learner-facing specification, not an answer key.

## 1. Purpose and starting point

Develop the runtime mental model required to predict, observe, explain, diagnose and choose solutions in real Node.js backend services. You already develop and support APIs, integrations and deployments using Node.js, TypeScript, PostgreSQL, Docker and Azure. Your résumé documents production troubleshooting and observability experience. We will build on that experience rather than teach JavaScript syntax or HTTP routing from scratch.

The supplied roadmap identifies Node runtime as an early, high-value track. The course brief identifies weaknesses in scheduling, microtask ordering, CPU versus I/O, worker selection and precise articulation; these are starting hypotheses to be tested, not new assessment conclusions. The database handoff documents strong practical correctness skills but unstable delayed isolation/Serializable recall, occasional invariant/primitive confusion and unnecessary locking. Short mixed retrieval checks will preserve that knowledge without reopening the database course. Its official status remains **PARTIALLY MASTERED**.

Think of the course as building an engineering test harness for your mental model: make a falsifiable prediction, run the experiment, compare the observations, repair the model and test it again in a different situation.

### Learning approach: why this structure

- **Retrieve and space:** start sessions from memory; revisit topics after roughly one day, one week and several weeks instead of rereading. Retrieval and distributed practice have substantial research support [L1–L3].
- **Worked examples and fading:** teach an unfamiliar mechanism with one explained example, then remove steps and move to independent tasks. Guidance is reduced rapidly when the learner can already reason independently [L4, L5].
- **Self-explanation and feedback:** predict, explain the causal chain, compare with measurements, and repair the explanation. Feedback targets the mechanism and next action, not vague praise [L6, L7].
- **Interleaving and transfer:** after initial understanding, mix cases that look similar but require different mechanisms. Transfer questions change domains, constraints and test formats [L8, L9].
- **Targeted practice and desirable difficulty:** work on a specific weakness, attempt first, obtain feedback and repeat at an appropriate difficulty. Difficulty is useful only when it promotes successful learning; practice alone does not establish professional expertise [L2, L10].

These principles are informed by research, not a claim that the exact schedule has been experimentally validated for professional Node.js engineers. The recent October 2026 classroom meta-analysis [L3] is corroborating evidence from school settings, not direct evidence about adult software engineers. The spacing schedule and pass thresholds below are course-design choices, adjustable to actual performance.

## 2. Prerequisites and environment

Expected: TypeScript/JavaScript functions, basic Promises, HTTP APIs, command line, Git, tests, basic PostgreSQL. No prerequisite course completion beyond that. Use an isolated local workspace, synthetic data only, never production hospital data or services.

At M1.L1 record `node --version`, `node -p 'JSON.stringify(process.versions)'`, `pnpm --version`, OS, logical CPU count, available memory and whether running in a container. Use an existing supported Node 22.x LTS installation if available (previous course used Node 22); Node 24 LTS is also acceptable. Pin the exact version used, module format and test environment in the README. Do not silently change versions mid-experiment. For signal labs use Linux, macOS, WSL or a Linux container: Windows native signal behavior is not equivalent. Check the official release schedule [N0].

Suggested repository:

```text
node-runtime-lab/
  README.md
  package.json
  labs/
    01-scheduling/
    02-cpu-http/
    03-io-vs-cpu/
    04-promise-concurrency/
    05-streams-memory/
    06-shutdown/
    07-investigation/
  scripts/                 # independent load generator and fixtures
  evidence/                # predictions, logs, measurements, assessment ledger
```

Use `.cjs` and `.mjs` explicitly for ordering exercises. TypeScript for implementation labs where useful, with a compiled JS entrypoint or a pinned runner. Native `node:http`, `node:fs`, `node:worker_threads`, `node:child_process`, `node:stream`, `node:perf_hooks`, `node:crypto`, `node:test` or Vitest suffice. PostgreSQL in Docker and `pg` are optional for the pool variant; a bounded instrumented resource simulation is acceptable when explicitly labelled. Avoid unnecessary frameworks, monitoring stacks, cloud deployment and architecture boilerplate. Use loopback addresses and cap experimental loads. Stop immediately if resources are stressed.

## 3. Learning objectives and evidence contract

| ID | Objective | Required evidence |
|---|---|---|
| O1 | Execution, call stack, callbacks, run-to-completion | Draw a stack and predict nested synchronous calls; explain blocked progress in a new example. |
| O2 | Event loop, timers, poll/check, Promise jobs, queueMicrotask, nextTick, context-dependent ordering | Correct partial ordering across CJS, ESM and I/O contexts; explain which orders are not guaranteed. |
| O3 | Async functions, await, sequential vs concurrent operations, Promise.all failure semantics | Predict continuation and failure; implement bounded concurrency with error handling. |
| O4 | CPU vs I/O; network readiness, file/crypto work and libuv pool | Compare real HTTP workloads and pool saturation; distinguish waiting from executing. |
| O5 | Worker threads, child processes, overhead, isolation, message/transfer semantics | Implement bounded worker solution; test error/exit handling; defend process vs worker. |
| O6 | Streams, pipeline, buffering, backpressure and errors | Compare memory and correctness; demonstrate slow sink and error handling. |
| O7 | Memory: stack/heap, GC, retention, caches, listeners, buffers, RSS | Diagnose retained references or payload pressure with repeated measurements. |
| O8 | Startup, signals and bounded graceful shutdown | Observe real SIGTERM while work is in flight, validate resource close and deadline. |
| O9 | Evidence-led performance diagnosis | Separate global event-loop problems from DB, pool, external I/O, CPU and memory issues using metrics and controlled changes. |
| O10 | Transfer and technical defense | Independently choose mechanisms and discuss costs in unfamiliar backend scenarios. |

All objectives require retrieval, application and delayed evidence. A completed lab is not equivalent to mastery. Out of scope: V8 compilation, hidden classes, inline caches, libuv source, native addons, advanced GC tuning, advanced clustering, Kubernetes, deep distributed systems, deep database optimization and generic framework tutorials.

## 4. How interactive sessions work

Normal session: 30–60 minutes. Labs: 60–90 minutes. An ordinary 45-minute lesson comprises 5–8 minutes closed-note retrieval, 8–12 minutes mental model/worked example, 10–15 minutes prediction or exercise, 8–10 minutes repair/transfer and 3 minutes exit check. For a lab, spend the first 5–10 minutes predicting and designing measurements, then build, run, compare and defend. Stop at a coherent checkpoint if necessary.

**Tutor protocol:** deliver one prompt or coherent exercise at a time, wait for the learner's response, then classify and adapt. Do not dump the course as a lecture. Keep the answer key out of the learner-facing document. Do not reveal prediction output or hidden incident causes before an attempt. Ask for explanation before executing; do not run the diagnostic code on the learner's behalf before prediction. The examples below are prompts, not solutions.

**Feedback classification:** correct; partially correct; correct intuition but wrong mechanism; incorrect; terminology problem; implementation problem; missing prerequisite. Multiple classifications are permitted if justified. Separate technical reasoning, terminology and English articulation. Ask for self-repair before showing an ideal answer when feasible.

**Hint ladder:** H0 independent; H1 neutral prompt (e.g. “what is running?”); H2 targeted conceptual cue; H3 partial trace or code scaffold; H4 worked solution. Record highest hint and what changed. H2–H4 success is practice evidence, not independent mastery. After correction use an unseen equivalent task, then retest later. If the prerequisite is genuinely absent, teach it instead of allowing endless struggle.

**Technical articulation:** Problem → Mechanism → Primitive → Trade-off → Production consequence. Ask what actually executes, what is waiting, which thread/process owns work, what evidence supports it, how 100 requests alter the system and what new cost the solution introduces. Analogies may introduce concepts but must be followed by precise explanations. English feedback includes a concise natural professional reformulation where helpful; language errors alone do not reduce technical scores.

**Independence:** no AI-generated solution, hints or notes during closed-book gates. In implementation gates official API reference is allowed after the design is committed; log lookups. Do not use AI code completion or paste earlier solutions. During learning, help is allowed and recorded. Tutor cannot verify independence from chat alone: learner reports conditions honestly, supplies code and real outputs. Keep evidence on disk and paste relevant excerpts. Never fabricate execution results.

## 5. Sequence and estimated effort

| Week | Lessons and labs | Planned effort | Exit checkpoint |
|---|---|---:|---|
| 1 | M1.L1–L2 (70 min), M2.L1–L2 (80 min), Lab 1 (60 min), recall (20 min) | 3h50 | Execution and scheduling predictions |
| 2 | M3.L1–L2 (75 min), Lab 4 (65 min), M4.L1 (40 min), Lab 3 (60 min), recall (15 min) | 4h15 | Async control and I/O vs CPU discrimination |
| 3 | M4.L2–L3 (80 min), Lab 2 (90 min), M5.L1 (40 min), recall (20 min) | 3h50 | Worker defense and CPU evidence |
| 4 | M5.L2 (40 min), Lab 5 (75 min), M6.L1 (45 min), Lab 6 (75 min), recall (15 min) | 4h10 | Memory/backpressure and shutdown |
| 5 | M7.L1 (45 min), Lab 7 (90 min), M8 assessment (150 min split), delayed check (30 min) | 5h15 | Integrated mastery gate |
| **Total** | | **21h20** | Excludes optional repair/retests |

Use 4–4.5 hours in typical weeks; week 5 is heavier and may extend into week 6. At 3.5 hours/week this specification takes about six weeks, not five. A busy week can use 2.5 hours without cramming later. Four weeks would require more weekly time or demonstrated competence that justifies skipping already-mastered instruction. Delayed checks cannot be compressed merely to meet the calendar. If week 5 tests a newly learned concept too soon, defer that concept's final status until a later retest.

## 6. Module 1 — Execution model and diagnostic

### M1.L1 — Diagnostic (35 min)

**First session:** begin only when the learner explicitly says “Start Module 1, Lesson 1.” Collect the environment info. Closed-note baseline: do not run code yet. Present one question at a time; the actual diagnostic may use fresh variants instead of the preview below.

1. Trace the calls to `a()` and `b()` in this snippet, drawing the stack before each log.

```js
function b() { console.log('b'); }
function a() { console.log('a1'); b(); console.log('a2'); }
console.log('start');
a();
console.log('end');
```

2. Predict logs for synchronous code surrounding one resolved Promise and one zero-delay timer; explain what executes immediately and later.
3. Compare a request awaiting a hospital API with one running a 600 ms synchronous transform. Predict the impact on another `/health` request.
4. An async function calculates for 500 ms before its first `await`. What would another request experience? How would you test that prediction?
5. Choose a mechanism for CPU-heavy report generation versus 100 database reads. Explain the cost of your choice.

Record confidence (0–100), answer, hint level and specific misconception. Do not teach during the diagnostic except to clarify wording. Use outcomes to adjust lesson depth; never infer mastery merely from confidence.

### M1.L2 — Execution and run-to-completion (35 min)

Trace stack frames, returns, synchronous callbacks (e.g. Array.map) versus scheduled callbacks, exceptions and the boundary between running JS and pending work. Worked example chosen after diagnostic; faded task traces a callback which invokes another function; independent task predicts two competing callbacks when one runs expensive code. Draw a timeline with separate rows for main JavaScript execution and external work. Retrieval: What does “single-threaded JavaScript” mean here? Does a function passed as a callback necessarily run later? What cannot interrupt a running synchronous JS callback on the same isolate?

**Gate G1:** independently trace a new stack example and explain why unrelated callbacks cannot progress during a long synchronous callback; distinguish process from thread and running from queued work.

## 7. Module 2 — Scheduling, event loop and microtasks

### M2.L1 — Scheduling and useful phases (40 min)

Build a model of runtime responsibilities: call stack, readiness/completion of I/O, scheduling of callbacks, timers (threshold not deadline), poll and check, Promise reactions and microtasks. Avoid phase-diagram trivia. Study one worked trace only after an attempt; then fill missing edges in a scheduling timeline. Compare main-module timer vs immediate with the same pair scheduled inside an I/O callback. Record Node version: modern libuv timer behavior differs from older releases [N1].

### M2.L2 — nextTick, microtasks and context (40 min)

Compare Promise reactions, `queueMicrotask`, Node's next-tick queue, callbacks and continuation of `await`. Examine CJS versus ESM top-level scheduling; distinguish guaranteed ordering within a defined context from nondeterministic scheduling. Investigate bounded microtask chains that delay other work; never create unbounded recursion. Learn why context matters instead of memorizing a universal ordering rule. `process.nextTick` is examined for existing code; consult current API status and prefer appropriate standard scheduling primitives in new code [N2].

### Lab 1 — Event loop prediction (60 min)

Save each case separately. Before execution write full prediction or partial order, confidence and a causal explanation. Run each 5–10 times, label environment and report observed variants. Never infer guarantees merely from repeated output.

Case A (`a.cjs`):

```js
console.log('A');
setTimeout(() => console.log('T'), 0);
Promise.resolve().then(() => console.log('P'));
console.log('B');
```

Case B (`b.cjs`, then same content in `b.mjs`):

```js
console.log('start');
setImmediate(() => console.log('I'));
setTimeout(() => console.log('T'), 0);
Promise.resolve().then(() => console.log('P'));
queueMicrotask(() => console.log('M'));
process.nextTick(() => console.log('N'));
console.log('end');
```

Case C (`c.cjs`):

```js
const fs = require('node:fs');
fs.readFile(__filename, () => {
  console.log('IO');
  setTimeout(() => console.log('T'), 0);
  setImmediate(() => console.log('I'));
  Promise.resolve().then(() => console.log('P'));
  process.nextTick(() => console.log('N'));
});
```

Case D (`d.cjs`):

```js
Promise.resolve().then(() => {
  console.log('P1');
  process.nextTick(() => console.log('N2'));
  queueMicrotask(() => console.log('M2'));
});
process.nextTick(() => console.log('N1'));
Promise.resolve().then(() => console.log('P2'));
```

Case E: independently write a bounded chain of microtasks (start small, at most 50,000 callbacks) and measure timer delay against a baseline. Explain which observations are timing-sensitive and what you would change to give other work opportunities to progress. Do not assume an async function or Promise chain automatically yields to I/O.

**Evidence:** prediction ledger, actual logs, explicit guaranteed vs variable relations, repaired model, and one unseen scheduling task. **Gate G2:** correct all important deterministic relations and identify context-dependent pairs without unjustified universal rules; explain event loop responsibilities in your own words.

## 8. Module 3 — Promises, async/await and bounded concurrency

### M3.L1 — What async and await actually do (35 min)

Trace synchronous prefix, return Promise, fulfillment/rejection, suspended continuation and later resumption. Discuss already-settled versus pending Promises and exceptions before/after awaits. Predict this before running:

```js
async function f() {
  console.log('f1');
  await 0;
  console.log('f2');
}
console.log('before');
const result = f();
result.then(() => console.log('done'));
console.log('after');
```

Explain where a thread is actually busy versus where the async function is waiting. Transfer: why a transaction is not created merely by sequential awaits.

### M3.L2 — Coordination, failures and pressure (40 min)

Compare dependency chains, independent operations, `Promise.all`, `Promise.allSettled`, rejection timing, cancellation and bounded concurrency. Distinguish starting a task from waiting for a task; compare already-created Promise arrays with lazy task functions. Design overload behavior: queue, concurrency cap, timeout, failure policy and bounded queue length. Distinguish concurrency from parallel CPU execution.

### Lab 4 — Promise concurrency (65 min)

Implement `task(id, delay, shouldFail)` using a timer as a controlled I/O-like simulation, plus start/end timestamps and active/peak counters. Use tasks of 80, 120, 160 ms. Predict sequential and concurrent elapsed-time ranges, not exact milliseconds. Compare sequential awaits and `Promise.all` under equal tasks. Introduce one early rejection; log which operations started, ended, failed and continued after the outer rejection. Explain how you would explicitly cancel an operation if its API supports cancellation.

Next create 100 lazy tasks targeting a simulated resource with capacity 5 and deterministic overload rejection or queueing. Compare sequential, unbounded and bounded concurrency (caps 3, 5 and 10). Report throughput, p95/p99, failures, peak active, queue wait and wall time. Implement a reusable bounded executor independently; test order of returned results as specified, max active, empty input, invalid limit and rejection policy; ensure every started task is handled. Use `allSettled` or another appropriate method to observe all outcomes. Do not launch 100,000 real requests; discuss that scenario theoretically. 

**Gate G3:** implement a limit that is actually enforced under failure; correctly explain rejection versus cancellation, and choose sequential/concurrent/bounded execution for a new case. A timer models waiting, not the internals of a database or network driver.

## 9. Module 4 — I/O, CPU, libuv pool, worker threads and child processes

### M4.L1 — Identify the resource doing the work (40 min)

Map an HTTP request onto the main JS isolate, OS/network readiness, libuv pool where applicable and external database or service. Compare network I/O to asynchronous filesystem, `dns.lookup`, selected crypto and zlib operations. Contrast synchronous and asynchronous APIs. The libuv pool is not the `worker_threads` API and not every asynchronous operation uses it [N3]. Explain CPU usage, queue wait and the difference between concurrency and actual parallelism.

### Lab 3 — I/O vs CPU (60 min)

Run a separate local upstream HTTP server on port 3101 with a controlled 300 ms delay, and a test service on 3100 with `/health`, `/io` calling the upstream via `fetch`, `/file` reading a local fixture asynchronously and `/cpu` doing bounded synchronous computation. Start the load client in a separate process. Compare health latency during 1, 5 and 10 concurrent requests to each endpoint; log event-loop delay and CPU. Verify upstream completion times and client timeouts. Include a timer-only control if useful, labelled simulation. Use the same computation/data sizes across trials, cap CPU duration per request at about 200–300 ms, avoid overlapping uncontrolled runs.

Pool extension: launch limited asynchronous `crypto.pbkdf2` tasks (calibrate to 50–150 ms each) concurrently with `fs.stat`/`fs.readFile` on a small fixture. Compare baseline and saturated batches, e.g. 2 versus 8 jobs, and optionally repeat using a different `UV_THREADPOOL_SIZE` set before process startup. Record environment and why metrics alone cannot prove a particular queue. Consider CPU contention as an alternate hypothesis; changing pool size is an experiment, not a production recommendation.

**Evidence:** separate upstream, service and load logs, measured CPU/delay/health distribution, evidence distinguishing external wait, main-thread execution and pool contention.

### M4.L2 — Worker threads and bounded execution (40 min)

Study workers as separate JS execution environments within one process, message passing, structured cloning versus transferable buffers and shared memory at conceptual level. Discuss startup, memory, serialization, scheduling, error/exit handling, pool reuse, finite queue, CPU quotas and cancellation. Compare algorithmic improvement, partitioning, workers and asynchronous job processing; no assumption that every workload benefits. Explain why moving ordinary network waiting to workers is usually unhelpful [N4].

### M4.L3 — Child processes and failure boundaries (40 min)

Compare a worker thread, separate Node process and external executable. Discuss independent address space, process lifecycle, IPC, exit code, stdout/stderr consumption, timeout, kill and cleanup. Explore `spawn(process.execPath, ['-e', ...])` locally with fixed arguments, not untrusted shell strings. Predict parent/child behavior when the child fails; verify exit events and no orphan processes. Distinguish `spawn`/`execFile` from synchronous APIs that wait on the caller. No clustering or distributed-service tutorial [N5].

### Lab 2 — CPU blocking HTTP service (90 min)

1. Implement `/health` returning a small fixed response and `/cpu-heavy` performing deterministic expensive synchronous computation, e.g. a fixed arithmetic loop with checksum. Calibrate a fixed iteration count to ~200–300 ms once; don't use time-based work in the comparison. Use the same function and inputs for all versions.
2. Start server and load driver as separate processes. Establish health-only baseline, then send CPU requests while probing health every 50 ms. Ensure overlap through server start/finish markers or another explicit coordination signal. Run three repetitions of each condition. Record latency, throughput, errors, event-loop metrics and CPU.
3. Implement a worker-based version, first one worker for proof, then reuse 1–2 workers (respect CPU quota) with a bounded queue. Maintain same endpoint/checksum. Handle message correlation, worker `error`/`exit`, queued tasks and shutdown. Define response for overload. Do not spawn one worker per request as the final design.
4. Repeat the same workload; compare per-route metrics. Include a single-request comparison to expose communication and startup costs. Verify equal checksums and correct failure behavior; a worker crash must not leave an unresolved request indefinitely.
5. Defend whether the solution improves health responsiveness, total throughput, both or neither on your hardware. Explain limits under CPU saturation and when a child process, job or algorithm change is better.

**Gate G4:** distinguish OS I/O, libuv pool, main JS and JS workers; prove CPU blocking with real overlapping HTTP requests; implement and defend bounded workers and compare child processes. A particular numerical speedup is not required if measurements are valid and the causal explanation holds.

## 10. Module 5 — Streams, backpressure and memory

### M5.L1 — Streaming and flow control (40 min)

Compare readable/writable/transform streams, full buffering and incremental processing. Trace producer, buffer and consumer; interpret writable `write()` return value, `drain`, high-water mark (a threshold rather than a strict memory cap), `pipeline`, propagation of errors and cleanup. Discuss object mode versus byte mode and chunk boundaries: a chunk is not necessarily a line or a complete record. Predict what happens when a fast producer meets a slow consumer. Worked example uses a small transform; independent design processes a large CSV without assuming each chunk is one row [N6].

### M5.L2 — Memory and retained objects (40 min)

At backend depth, distinguish stack frames and heap-managed objects, reachability and garbage collection, retained references, unbounded caches, event listeners, closures and large Buffers. Interpret `process.memoryUsage()` (`rss`, `heapUsed`, `heapTotal`, `external`, `arrayBuffers`; avoid summing overlapping categories). Compare a transient allocation spike to repeatable growth under equivalent workloads. Do not infer a leak solely from RSS not dropping. Predict what happens when a request-scoped payload is saved in a global array; replace with bounded retention and compare across multiple cycles. Discuss memory pressure, GC pauses and container limits without tuning V8.

### Lab 5 — Streams and memory (75 min)

Generate a deterministic synthetic 64–128 MiB file incrementally (reduce size for available memory). Implement the same checksum/hash and output operation using (A) `readFile`/whole-buffer and (B) stream/pipeline. Verify identical byte count and output hash. Run each mode in a fresh process at the same settings; sample RSS, heapUsed, external and arrayBuffers at baseline, major phase boundaries and during execution (timer-based sampling may miss peaks during synchronous work). Report peak observed memory, elapsed time, correctness, and any measurement limitations.

Backpressure experiment: create a fast finite producer and a deliberately slow writable sink (e.g. a few milliseconds per chunk). Compare a manually written version that ignores write pressure with a version using pipeline or explicitly respecting `write()` and `drain`. Cap total bytes and queue growth to safe local limits. Log writableLength and peak RSS, and verify the full byte count. Inject a sink error mid-transfer; prove the source and destination are cleaned up and caller sees rejection. Add an optional bounded vs unbounded in-memory cache exercise with synthetic records and repeated cycles. Explain why streaming cannot solve every CPU or memory issue, and why parsing giant JSON synchronously may still block.

**Gate G5:** implement a stream pipeline, explain backpressure in causal terms, measure memory trade-offs, diagnose a separate retained-reference example and demonstrate error handling. No credit for a streaming version that buffers the full resource elsewhere.

## 11. Module 6 — Process lifecycle and graceful shutdown

### M6.L1 — Startup, termination and in-flight work (45 min)

Trace startup: load configuration, initialize resources, begin listening, readiness. Compare SIGINT and SIGTERM, natural exit, forced exit, asynchronous cleanup and deadline. Understand that registering a signal handler changes default behavior; stop accepting new work, drain or cancel existing work according to contract, close DB/queue/worker resources only when dependent work is complete, then exit. Distinguish HTTP connection close from application-level completion, including keep-alive and long-lived/upgraded connections. Explain trade-offs when the platform's termination grace period is shorter than requests. Read runtime API semantics for the pinned version [N2, N7].

### Lab 6 — Graceful shutdown (75 min)

Use a server child process with `/health`, `/ready`, and `/slow` (e.g. 600 ms, controlled by an explicit start message) and an instrumented resource with an asynchronous `close` method. A separate driver launches the service, waits for readiness, starts `/slow`, waits for handler-start evidence, then sends SIGTERM. Test an intentionally abrupt version first; record client outcome, exit status, resource-close marker and elapsed time. Do not run against a real production database.

Implement a shutdown coordinator with a single idempotent transition, readiness false, no admission of new requests/jobs, HTTP listener closure, in-flight tracking, resource cleanup, and a bounded total deadline. Define what happens to work that cannot finish. Compare normal and slow requests; send duplicate signals; inject resource close failure; create an intentionally nonterminating request and verify deadline. Make the deadline shorter than the hosting environment grace period in a real design. Use a test driver to assert event ordering and bounded exit; tolerate platform-specific signal differences by running under Linux/WSL. Explicitly account for existing keep-alive requests and test them, not only new TCP connections. Avoid unconditional immediate `process.exit()` on ordinary graceful path; reason about when forced termination is necessary.

**Gate G6:** demonstrate with real signals that admitted work can finish, new work is refused and resources are closed in correct order; prove a finite timeout path and defend what a client may observe. A log saying “shutdown complete” alone is insufficient.

## 12. Module 7 — Performance investigation

### M7.L1 — Hypotheses before solutions (45 min)

Use the following investigation loop for a production incident. Do not mechanically assume the list is exhaustive or in fixed priority order.

1. Establish symptom and scope: change/deploy timeline, affected routes/instances, requests, p50/p95/p99, throughput, errors and timeouts. Compare like traffic and payloads.
2. Look at CPU relative to process/container quota; event-loop delay and utilization; memory/GC trends; distinguish local JS progress from external wait. Inspect CPU profile for attribution when justified.
3. Break down request duration: queue/admission wait, connection acquisition, actual DB execution, lock wait where relevant, upstream DNS/connect/request/response, JS processing and serialization. Track pool pending/active/idle counts. Separate server latency from client-observed latency.
4. Form at least two plausible hypotheses and state predicted evidence for each, what would disconfirm it and which lowest-cost measurement to obtain next.
5. Change one variable in a local/staging reproduction; repeat baseline and mitigation under comparable load. Check correctness and unintended side effects; do not declare victory from one sample.
6. Explain recommended mitigation, alternatives, rollback, guardrails and what to monitor. Scaling is a candidate, not a default. Profile and trace only with appropriate privacy and operational precautions.

Measurement kit: `performance.now()` for elapsed time; `process.cpuUsage()` delta with wall time and CPU quota context; `monitorEventLoopDelay({resolution: 10})` (nanoseconds; convert to ms); `performance.eventLoopUtilization()` deltas; `process.memoryUsage()`; route and dependency spans; pool wait/queue duration; `node --cpu-prof` for controlled runs [N8]. A high ELU is not a CPU profile, and low delay does not rule out saturation in another process or resource. ELU is not overall machine CPU usage. Let the event loop run long enough to sample before and after load; reset/snapshot metrics per window. Do not trust p99 from tiny samples: report sample counts, use larger bounded runs if needed, and otherwise report range/max with caution. A load generator in the same blocked process is invalid for independent health probes. Closed-loop clients may hide latency under overload; state workload model and timeouts. Use absolute numbers only as observations for your environment, not universal thresholds.

### Lab 7 — Blind performance investigation (90 min)

The tutor will supply a small local black-box service and run instructions at the start of this lab. The learner must not inspect the implementation or fault switches until after recording initial hypotheses and selecting instrumentation. The tutor must actually provide runnable source or an equivalent learner-runnable harness at that time, not invent telemetry. The service includes `/health`, a report endpoint and an integration endpoint, with synthetic records and controlled dependency endpoints. Possible fault families include long synchronous JS, upstream delay, DB delay, simulated bounded resource/pool starvation, large in-memory operations or mixed faults. These are possibilities, not a disclosed answer. Prefer real local network and real CPU work; use a real `pg` pool if configured, otherwise label pool/DB timing as simulation. The instructor chooses at least two unseen configurations, without revealing which.

Procedure: establish baseline, gather route-specific latency, errors, throughput, CPU, event-loop delay/ELU, RSS/heap/external, dependency and acquisition timings. Ask for hypotheses before receiving additional telemetry. Choose the next experiment, predict what would change and measure. Implement one targeted change or propose a testable mitigation; rerun comparable load. Inspect the cause only after the diagnosis is committed. For one scenario demonstrate why a plausible competing hypothesis is not supported. In a second scenario change the fault or domain; no step-by-step hint. Produce a short incident report with supporting evidence and limitations.

**Gate G7:** independently diagnose unfamiliar cases using measurements that discriminate at least two mechanisms; select a proportionate mitigation and verify its effect. If cause remains uncertain, explain missing evidence instead of guessing. A correct guess with no evidence does not pass.

## 13. Retrieval and interleaving schedule

At the start of each session, recall one concept from the prior session and one older concept without notes. After a miss, allow self-repair and targeted feedback; schedule a fresh variant on the next study day and roughly 7 days later. For a major concept, collect at least one independent delayed success (minimum 7 days after last substantive teaching/hint) and one independent transfer or implementation success. The 7-day minimum is a conservative course policy, not a universal research threshold. A correct immediate repair is logged separately. Schedule dates from actual learning, not calendar labels.

| Checkpoint | Node retrieval (examples; no answers) | Previous-course check (5–8 min max) |
|---|---|---|
| Week 1, second session | Trace new stack; callback sync or scheduled? | Two reads around another committed write: compare isolation outcomes. |
| Week 2 | Predict fresh microtask/timer code; async prefix; external wait vs callback execution | Define Serializable precisely and compare consistent lock ordering; identify SQLSTATE retry scope. |
| Week 3 | Predict failure of parallel awaits; distinguish network wait, CPU and pool; defend worker choice | Coupon balance scenario: state business invariant, failure mechanism, smallest primitive. |
| Week 4 | Mixed health latency, pool saturation, worker error and stream pressure | New conditional capacity rule: atomic update vs explicit row lock; classify 23505, 40P01, 40001. |
| Week 5 or later | New scheduling context, memory trend, shutdown timeline, hidden incident | Novel cross-row on-call or voucher rule; compare isolation, deadlocks and whole-transaction retries. |
| ~1 week after completion | Retest most fragile Node objectives with unseen examples | Revisit any previous-course items that still needed hints. |
| ~1 month after completion | Cumulative scenario and short technical defense | Fresh mixed isolation/primitive questions; report to master chat. |

Database checks are evidence for the master chat, not a separate pass requirement for this Node course. Log independent vs assisted results, and never revise the previous course's official status here.

### Question bank (practice, not answer key)

**Execution/scheduling:** What happens when you call an async function? Explain the call stack and event loop without reciting phases. What does a zero-delay timer actually promise? Compare Promise jobs, nextTick and setImmediate in a specified context. Can microtasks starve other work? Why is top-level CJS ordering not automatically portable to ESM?

**Concurrency and resources:** Is `await` blocking? In what sense? What can go wrong with `Promise.all` on 100,000 tasks? Does one rejection cancel the other operations? Which resource limits throughput when an external hospital API takes 800 ms? How can async crypto impact otherwise unrelated file operations? What does a worker thread do that libuv's pool does not? When would you prefer an external process? What costs come with cloning a 20 MiB payload to a worker?

**Memory/lifecycle:** Why use streams? What is backpressure and how does a writable communicate pressure? Does a high-water mark bound total process memory? Why can RSS increase while heapUsed looks stable? How would you verify a leak? What happens when SIGTERM arrives during a request? What if a worker or DB close hangs?

**Diagnosis and defense:** Why could Fibonacci in one endpoint slow `/health`? What evidence separates CPU blocking from connection-pool waits? How would you investigate p99 rising while median remains stable? Why is adding instances not necessarily the right fix? What do event-loop delay and ELU each tell you, and what do they not prove? Answer mechanism, primitive, cost and production consequence.

### Transfer problem bank

Use these after the relevant basics; tutor may vary the numbers and constraints. Do not solve them before the learner attempts them.

- **CSV import:** a 500 MiB upload, limited RAM, validations against DB and duplicate handling. Choose buffering/streaming, bounded concurrency, workers or jobs where appropriate; explain chunk boundaries, failure, memory and throughput.
- **Image/PDF transformation:** CPU-heavy 700 ms conversion, HTTP latency budget 250 ms, limited cores. Compare inline work, worker pool, external executable and asynchronous job; explain isolation, queue limits and what user receives.
- **Healthcare integration:** 100 concurrent routes call a hospital endpoint that sometimes takes 5 seconds. Explain what is waiting, what still consumes resources, limits, timeout/cancellation and diagnostic metrics. Use synthetic data only.
- **Password hashing:** compare async password hashing, sync hashing and network I/O under mixed load; identify resource and potential saturation. Do not weaken real password hashing parameters to optimize a lab.
- **Report generation:** DB extraction followed by CPU formatting and a slow client; decompose query/acquisition, I/O, CPU, memory and delivery; choose interventions and measurements.
- **Novel examples:** notification fan-out with upstream rate limit; gzip export during health probes; cache growth under tenant churn; deployment with long-lived clients; large JSON parse after an async fetch. Require independent design choices, alternatives and falsification evidence.

## 14. Module 8 — Final assessment and strict mastery gate

Target 150 minutes split into three sessions of 45–60 minutes, plus a 30-minute delayed checkpoint. If implementation or retention needs longer, extend. Use unseen variants rather than exact questions rehearsed above. No answers or hidden fault details are included here. Tutor must deliver actual snippets, cases and acceptance criteria at assessment time. First attempts are recorded before feedback; a repair round cannot overwrite original evidence.

### Part A — Delayed retrieval (20 minutes)

Eight short closed-note prompts: execution model, scheduling, async continuation, failure/concurrency, I/O vs CPU/pool, worker vs process, backpressure/memory, shutdown. Require precise explanations and confidence. Use fresh wording; some objectives may need separate delayed checks after teaching dates.

### Part B — Code prediction (20 minutes)

Four unseen short executable snippets: CJS with microtasks and nextTick; top-level context with timer/immediate variable ordering; I/O callback context; nested async/Promise continuation. Learner predicts before running, marks indeterminate relationships and explains them. Correct output with an incorrect mechanism does not count as mastery. Then run and record discrepancies.

### Part C — Debugging (25 minutes)

Two unrelated cases with bounded evidence: global latency under load and route-specific latency with dependency/resource contention or memory symptoms. For each, identify competing hypotheses, request measurements, interpret results, propose a targeted fix and verification. Include one code defect involving resource or promise lifecycle. Do not name the fault category in advance. Use real runnable experiments or explicitly labelled synthetic telemetry where appropriate.

### Part D — Implementation (45 minutes initially; extend to 60–90 if necessary)

Build a small local service from an unseen requirement combining two or more runtime objectives, e.g. process a bounded synthetic batch while retaining responsiveness and handling failures. Exact task and acceptance tests are provided at the assessment. Specify design and trade-offs before consulting API docs; no generated solution or old lab code. Test with a separate client; include evidence of correctness, responsiveness, overload/failure behavior and cleanup. Instructor may select a worker pool, bounded async executor or stream + graceful lifecycle variant based on least independently demonstrated objectives. Requirements must be sufficient to independently assess chosen objectives, not demand unrelated architecture. Other objectives require separate lab evidence.

### Part E — Technical defense (20 minutes)

Five interview-style prompts drawn from untested combinations: explain the event loop; what async/await does; why a CPU-heavy endpoint affects others; worker/process/libuv trade-off; how to investigate latency or perform shutdown. Use Problem → Mechanism → Primitive → Trade-off → Production consequence when applicable. Challenge with a changed constraint or counterexample. Score English separately from technical content.

### Part F — Transfer (20 minutes)

Two fresh realistic scenarios with changed constraints and competing solutions (not duplicates of the labs). Require mechanism, evidence, decision, rejection of a plausible alternative and production consequences. Example domains may include tenant export, CPU-bound document transformation, or upstream fan-out with quotas; tutor supplies exact unseen cases.

### Scoring and decision rules

For each objective, score each evidence item: **0** absent/incorrect; **1** partial or assisted; **2** independently correct mechanism and application; **3** independently correct with relevant trade-offs, limitations and transfer. Score implementation using actual assertions/results, not narrative alone. H2–H4 assistance caps the attempt at 1 for mastery purposes. H1 that changes the reasoning is assisted and requires a fresh independent variant. Maintain objective evidence, not just aggregate score.

| Objective | Essential gate evidence |
|---|---|
| O1–O2 | G1/G2 and Parts A/B: correct important deterministic scheduling relations; correctly identify context-dependent ones; no unresolved central misconceptions. |
| O3 | G3 + fresh Part B or D/F: bounded executor and failure semantics, appropriate choice under constraints. |
| O4–O5 | Labs 2/3 + Part C/E/F: actual HTTP blocking experiment and working worker implementation; correct worker/libuv/process distinctions. |
| O6–O7 | Lab 5 + Part A/C/F: real stream vs buffer comparison, backpressure, error handling and retention diagnosis. |
| O8 | Lab 6 + fresh Part A/E/D/F: actual signal/drain/timeout behavior and lifecycle reasoning. |
| O9 | G7 + Part C: hypothesis and discrimination evidence, not just correct guess. |
| O10 | Parts E/F: independent transfer and defensible trade-offs across all major families. |

**MASTERED:** all 10 objectives have independent score ≥2 on required evidence, including implementation where relevant, at least one unseen transfer/diagnostic application and a closed-note delayed success ≥7 days after last substantive help for each major concept. No unresolved essential misconception or unverified required practical lab. Trade-off defenses must be independently precise (score 3 for O10). A high overall score cannot compensate for a failed essential objective.

**PARTIALLY MASTERED:** substantial independent competence and working practical evidence, but one or more objective gates, delayed checks or articulation/transfer requirements are incomplete. State the specific gaps and how to test them; don't retest the same item immediately and relabel as mastered.

**NOT YET MASTERED:** central objectives remain weak, required practical skills cannot be demonstrated independently, or evidence is too sparse to establish substantial competence. Distinguish lack of assessment from demonstrated weakness in the matrix. At course start no completion status is assigned.

A gate failure triggers targeted teaching/practice and fresh assessment, with delayed check if needed. No fixed percentage or calendar deadline overrides these criteria. The tutor may accelerate known lessons after independent evidence but may not skip essential lab/retention requirements.

## 15. Progress and evidence ledger

- [ ] M1.L1 diagnostic and environment recorded
- [ ] M1.L2 / G1 execution
- [ ] M2.L1–L2 / Lab 1 / G2 scheduling
- [ ] M3.L1–L2 / Lab 4 / G3 concurrency
- [ ] M4.L1 / Lab 3 I/O and CPU
- [ ] M4.L2–L3 / Lab 2 / G4 workers and processes
- [ ] M5.L1–L2 / Lab 5 / G5 streams and memory
- [ ] M6.L1 / Lab 6 / G6 shutdown
- [ ] M7.L1 / Lab 7 / G7 performance investigation
- [ ] Part A delayed retrieval
- [ ] Part B prediction
- [ ] Part C debugging
- [ ] Part D independent implementation
- [ ] Part E technical defense
- [ ] Part F transfer
- [ ] All delayed checks recorded (including DB checks as separate evidence)
- [ ] Final status and handoff written

Suggested entry per attempt (save after each session):

```text
Date / session / objective:
Task and environment:
First prediction / explanation / confidence:
Actual result (logs, assertions, code paths, sample size):
Classification and score:
Highest hint / docs used / independence:
Misconception and learner's repair:
Transfer result:
Delayed retest due date / result:
Technical articulation / English feedback:
Next action:
```

Maintain one objective matrix with ID, status (Mastered / Developing / Weak / Not assessed), evidence references, highest help required, confidence (high/medium/low based on evidence), last independent success, next delayed check. Track misconceptions individually, including their original wording and whether a later unseen test resolves them. The course chat can use these saved notes to avoid losing evidence in a long conversation; the learner should keep a local copy. No assessment conclusions yet.

## 16. Completion handoff contract

At actual completion create `nodejs-runtime-performance-handoff.md` for the master study chat. Use observed evidence, not this syllabus or claims based on lesson completion. Required sections:

1. Course and exactly one final status (MASTERED / PARTIALLY MASTERED / NOT YET MASTERED), with reason.
2. Overall result and learning objective matrix: each objective's status, evidence, help required and confidence.
3. Labs completed: implementation, reproduced behavior, measurements, solution, independence, help and what it proves; include missing labs.
4. Misconceptions: initial, correction, delayed evidence and resolved/not resolved.
5. Runtime mental model: event loop, microtasks, Promises, timers, async/await, CPU vs I/O and workers.
6. Performance diagnosis, technical articulation, and unfamiliar transfer performance.
7. Retention: strongly retained, needs reinforcement, not retested after delay; include dates where possible.
8. Previous-course retention evidence: RC/RR, Serializable, invariant/primitive, atomic update/row lock, SQLSTATE classification; do not change the DB course status.
9. Interview readiness: how would the learner perform tomorrow on Mid-Level Node backend questions? What could expose them in a Strong-Mid interview?
10. Production readiness; remaining weaknesses by knowledge/implementation/articulation/retention/production experience, importance low/medium/high.
11. Remediation: choose no remediation needed / small targeted remediation needed / significant remediation needed; explain.
12. Prerequisites unlocked and suggested retention checks in ~1 week, ~1 month and later cumulative reviews. Do not choose the next course for the master chat.
13. End with a concise factual evidence-only handoff. Distinguish independently demonstrated competence, assisted practice and untested material.

## 17. References

### Learning science (selected research, checked December 2026)

- **[L1]** Agarwal, P. K., Nunes, L. D., & Blunt, J. R. (2021). Retrieval Practice Consistently Benefits Student Learning: A Systematic Review of Applied Research in Schools and Classrooms. *Educational Psychology Review*. https://doi.org/10.1007/s10648-021-09595-9
- **[L2]** Carpenter, S. K., Pan, S. C., & Butler, A. C. (2022). The science of effective learning with spacing and retrieval practice. *Nature Reviews Psychology*. https://doi.org/10.1038/s44159-022-00089-1 ; Latimier, A., Peyre, H., & Ramus, F. (2021). A Meta-Analytic Review of the Benefit of Spacing out Retrieval Practice Episodes on Retention. *Educational Psychology Review*. https://doi.org/10.1007/s10648-020-09572-8
- **[L3]** A Meta-Analysis of the Effectiveness and Boundary Conditions of Retrieval Practice, Distributed Practice, and Interleaved Practice in Authentic School Classrooms (29 October 2026). *Educational Psychology Review*, 38, article 137. https://doi.org/10.1007/s10648-026-10225-5
- **[L4]** Renkl, A. (2021). The Worked Example Principle in Multimedia Learning. In *The Cambridge Handbook of Multimedia Learning*. https://www.cambridge.org/core/books/abs/cambridge-handbook-of-multimedia-learning/worked-example-principle-in-multimedia-learning/CDECDB094C169A37A79F589994C8F641
- **[L5]** The Effects of Worked-Out Example and Metacognitive Scaffolding on Problem-Solving Programming (2023). *Journal of Educational Computing Research*. https://doi.org/10.1177/07356331231174454 — direct programming evidence, but novice undergraduate sample, not professional engineers.
- **[L6]** Bisra, K., et al. (2018). Inducing Self-Explanation: A Meta-Analysis. *Educational Psychology Review*. https://doi.org/10.1007/s10648-018-9434-x
- **[L7]** Wisniewski, B., Zierer, K., & Hattie, J. (2020). The Power of Feedback Revisited: A Meta-Analysis of Educational Feedback Research. *Frontiers in Psychology*. https://doi.org/10.3389/fpsyg.2019.03087
- **[L8]** Brunmair, M., & Richter, T. (2019). Similarity matters: A meta-analysis of interleaved learning and its moderators. *Psychological Bulletin*. https://pubmed.ncbi.nlm.nih.gov/31556629/ ; A systematic review of interleaving as a concept learning strategy (2021). *Review of Education*. https://doi.org/10.1002/rev3.3266
- **[L9]** Pan, S. C., & Rickard, T. C. (2018). Transfer of test-enhanced learning: Meta-analytic review and synthesis. *Psychological Bulletin*. https://pubmed.ncbi.nlm.nih.gov/29733621/
- **[L10]** Macnamara, B. N., Hambrick, D. Z., & Oswald, F. L. (2014). Deliberate practice and performance in music, games, sports, education, and professions: A meta-analysis. *Psychological Science*. https://pubmed.ncbi.nlm.nih.gov/24986855/ — a caution against assuming practice accounts for all professional performance.
- **Supplementary synthesis:** Donoghue, G. M., & Hattie, J. A. C. (2021). A Meta-Analysis of Ten Learning Techniques. *Frontiers in Education*. https://doi.org/10.3389/feduc.2021.581216

### Technical references (official documentation; use the matching installed major version)

- **[N0]** Node.js release schedule: https://nodejs.org/en/about/previous-releases
- **[N1]** Event loop, timers and nextTick: https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick
- **[N2]** Process API (signals, nextTick, memory and CPU metrics): https://nodejs.org/api/process.html
- **[N3]** Don't Block the Event Loop (or the Worker Pool): https://nodejs.org/learn/asynchronous-work/dont-block-the-event-loop
- **[N4]** Worker threads: https://nodejs.org/api/worker_threads.html
- **[N5]** Child processes: https://nodejs.org/api/child_process.html
- **[N6]** Streams: https://nodejs.org/docs/latest-v22.x/api/stream.html ; backpressure: https://nodejs.org/learn/modules/backpressuring-in-streams
- **[N7]** HTTP server lifecycle: https://nodejs.org/api/http.html
- **[N8]** Performance hooks: https://nodejs.org/api/perf_hooks.html ; diagnostic guidance: https://nodejs.org/en/learn/diagnostics
- Node 22 documentation index (for version-sensitive APIs): https://nodejs.org/docs/latest-v22.x/api/ ; Node 24: https://nodejs.org/docs/latest-v24.x/api/

### Learner-provided context

- `Henrique_Resume_Backend (2).pdf`, one-page résumé.
- `Mid_to_Strong_Mid_Roadmap (1).md`, especially sections 1–4, 6, 8 and the continuous articulation track.
- `database-correctness-concurrency-handoff(2).md`, especially sections 1–3, 9, 14–18, 22–26.
- Course brief supplied on 2 December 2026, sections 1–29.

Technical links are reference material, not required reading in bulk; consult only the relevant section after prediction as instructed. Several version-specific documentation pages could not be retrieved during authoring; the pinned version behavior must be checked in the lab itself. No lab has been implemented or executed for the learner, and no competence is inferred from this design. The final incident configuration and assessment variants are intentionally withheld until the appropriate sessions.

---

**To begin:** explicitly send `Start Module 1, Lesson 1`. The instructor will collect environment details and administer the first diagnostic question without revealing its solution.
