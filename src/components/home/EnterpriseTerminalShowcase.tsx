"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

const tabs = [
  {
    id: "java",
    name: "BatchPartitionPipeline.java",
    badge: "JAVA 21 LTS",
    code: `// Hardware-sympathetic batch partitioner: zero ORM overhead, Keyset Seek
@Bean
@StepScope
public ItemReader<OrderRecord> partitionedOrderReader(
    @Value("#{stepExecutionContext['minOrderId']}") Long minId,
    @Value("#{stepExecutionContext['maxOrderId']}") Long maxId) {
  
  return new JdbcCursorItemReaderBuilder<OrderRecord>()
      .name("partitionedOrderReader")
      .dataSource(beyondRetailDataSource)
      .sql("""
          SELECT order_id, warehouse_id, total_amount, status
          FROM retail_orders
          WHERE order_id BETWEEN ? AND ?
          ORDER BY order_id ASC
          """)
      .preparedStatementSetter(ps -> {
        ps.setLong(1, minId);
        ps.setLong(2, maxId);
      })
      .rowMapper(new OrderRecordRowMapper())
      .fetchSize(2500) // matches CPU L3 cache-line bandwidth
      .build();
}`,
  },
  {
    id: "kafka",
    name: "event-topology.yaml",
    badge: "KAFKA & EIP",
    code: `apiVersion: kafka.strimzi.io/v1beta2
kind: KafkaTopic
metadata:
  name: beyond-retail.orders.partitioned.v1
  labels:
    strimzi.io/cluster: beyond-retail-cluster
spec:
  partitions: 16
  replicas: 3
  config:
    cleanup.policy: compact,delete
    min.insync.replicas: 2
    compression.type: zstd
    message.timestamp.type: CreateTime
    segment.bytes: 1073741824 # 1GB segmented for SSD sequential write throughput`,
  },
  {
    id: "metrics",
    name: "telemetry-bench.log",
    badge: "MICROMETER / SRE",
    code: `[BENCHMARK] Target: Beyond Retail Okhla Distribution Engine (DEL-WH-001)
[OK] JVM Runtime: OpenJDK 64-Bit Server VM (build 21.0.3+9-LTS)
[OK] Concurrency: 128 Virtual Threads mounted on 8 Carrier Workers
[METRICS] Throughput: 48,250 msgs/sec
[METRICS] Latency p50: 0.42ms | p95: 1.15ms | p99: 1.84ms
[METRICS] Heap Allocation: 42MB/sec (Eden zero GC pause via off-heap buffer)
[STATUS] Carrier thread pinning detected: 0 occurrences
[RESULT] Production Invariant PASSED. Zero memory leaks detected.`,
  },
];

export function EnterpriseTerminalShowcase() {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);

  const current = tabs[activeTab];

  async function handleCopy() {
    await navigator.clipboard.writeText(current.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="relative mt-12 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 shadow-2xl dark:border-white/10 dark:bg-[#0b0e14]">
      {/* Top macOS Window Frame Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-zinc-900/90 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center gap-3">
          {/* macOS Traffic Lights */}
          <div className="flex items-center gap-1.5 select-none" aria-hidden="true">
            <span className="size-3 rounded-full bg-[#ff5f56]" />
            <span className="size-3 rounded-full bg-[#ffbd2e]" />
            <span className="size-3 rounded-full bg-[#27c93f]" />
          </div>

          <div className="h-4 w-px bg-white/10 mx-1" />

          {/* IDE Tabs */}
          <div className="flex items-center gap-1">
            {tabs.map((tab, idx) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(idx)}
                className={`rounded-md px-3 py-1 font-mono text-xs font-medium transition-all ${
                  activeTab === idx
                    ? "bg-white/10 text-white shadow-sm border border-white/10"
                    : "text-zinc-400 hover:text-zinc-200 hover:bg-white/5"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded border border-violet-400/30 bg-violet-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-violet-300">
            {current.badge}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-zinc-300 hover:bg-white/10 transition-colors"
            title="Copy code to clipboard"
          >
            {copied ? (
              <>
                <Check size={12} className="text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy size={12} />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Area */}
      <div className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-zinc-300 sm:p-6">
        <pre className="selection:bg-violet-600 selection:text-white">
          <code>
            {current.code.split("\n").map((line, idx) => (
              <div key={idx} className="table-row">
                <span className="table-cell select-none pr-6 text-right font-mono text-zinc-600">
                  {idx + 1}
                </span>
                <span className="table-cell whitespace-pre">{line}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      {/* Status Bar */}
      <div className="flex items-center justify-between border-t border-white/5 bg-zinc-900/50 px-4 py-2 font-mono text-[11px] text-zinc-500">
        <div className="flex items-center gap-2">
          <Terminal size={12} className="text-violet-400" />
          <span>Beyond Retail Production Architecture · Zero Magic</span>
        </div>
        <div>UTF-8 · LF</div>
      </div>
    </div>
  );
}
