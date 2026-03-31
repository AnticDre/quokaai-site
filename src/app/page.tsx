import Link from "next/link";

const services = [
  {
    icon: "⚙",
    title: "RLHF & Model Calibration",
    desc: "Domain expert preference data for QA agents. Teaching models the difference between a valid oracle and a fluent guess.",
    tag: "New capability",
    iconBg: "bg-accent-dim",
  },
  {
    icon: "Δ",
    title: "Metamorphic Testing",
    desc: "Systematic MR-based test scaffolds that expose inconsistencies without needing a ground-truth oracle.",
    iconBg: "bg-blue-500/10",
  },
  {
    icon: "⚠",
    title: "Hallucination Detection",
    desc: "Structured evaluation frameworks measuring faithfulness, grounding and factual consistency across model outputs.",
    iconBg: "bg-red-400/10",
  },
  {
    icon: "⇄",
    title: "RAG Validation",
    desc: "End-to-end quality assessment of retrieval-augmented pipelines. Context relevance, chunk quality, retrieval recall.",
    iconBg: "bg-green/10",
  },
  {
    icon: "◆",
    title: "Prompt Injection Auditing",
    desc: "Adversarial testing of system prompts, guardrails and boundary conditions. Red-teaming with a tester's rigour.",
    iconBg: "bg-purple-400/10",
  },
  {
    icon: "★",
    title: "Agentic AI Testing",
    desc: "Multi-agent system validation. Tool-use verification, routing logic, safety component coverage and conversation flow testing.",
    iconBg: "bg-orange-400/10",
  },
];

const approach = [
  {
    num: "01",
    title: "Define the oracle",
    desc: 'What does "correct" mean for your system? We establish evaluation criteria grounded in clinical, business or domain judgement before writing a single test.',
  },
  {
    num: "02",
    title: "Build the scaffold",
    desc: "Metamorphic relations, property-based tests and structured eval suites that scale. Automation earns trust incrementally through calibration against human judgement.",
  },
  {
    num: "03",
    title: "Three amigos review",
    desc: 'QA engineer, domain expert and product owner triangulate on quality gates. No single perspective owns the definition of "good enough".',
  },
  {
    num: "04",
    title: "Continuous calibration",
    desc: "Models drift. Requirements change. We build feedback loops that keep your quality gates aligned with production reality.",
  },
];

const proofs = [
  {
    quote: "Built a 114-test simulation of a multi-agent coaching platform covering safety components, conversation quality and tenant isolation.",
    name: "Compass Platform Assessment",
    role: "Multi-agent wellbeing system · ISO 27001",
    initial: "C",
  },
  {
    quote: "37-heuristic AI content detection framework on a 410-point scale. Rigorous enough to distinguish archaic legal text from modernised AI summaries.",
    name: "Detection Framework v2.1",
    role: "AI content analysis · 37 heuristics",
    initial: "D",
  },
  {
    quote: "20 metamorphic relations across six system components. 89 tests validating paraphrase invariance, context injection resilience and boundary conditions.",
    name: "Wellbeing MT Scaffold",
    role: "Metamorphic testing · Python/Giskard",
    initial: "M",
  },
];

const tags = [
  "RST Methodology", "Oracle Problem", "Metamorphic Testing",
  "Property-Based Testing", "ISO 27001", "Python", "Go",
  "Clojure", "Playwright", "Giskard", "NetworkX",
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="pt-24 sm:pt-32 px-5 sm:px-10 pb-12 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-[radial-gradient(ellipse,rgba(234,179,96,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="animate-fade-in-up inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-accent-dim border border-[--border-accent] rounded-full text-xs font-medium text-accent mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          Available for engagements
        </div>

        <h1 className="animate-fade-in-up animate-delay-1 font-serif text-[38px] sm:text-[52px] font-medium leading-[1.12] tracking-tight mb-4">
          Teaching AI what{" "}
          <em className="text-accent italic">good testing</em>{" "}
          looks like
        </h1>

        <p className="animate-fade-in-up animate-delay-2 text-[15px] leading-relaxed text-txt-secondary max-w-[380px] mb-7">
          AI testing consultancy for teams building, deploying and evaluating LLM-powered systems. We bring testing epistemology to the model training pipeline.
        </p>

        <div className="animate-fade-in-up animate-delay-3 flex gap-3">
          <a href="#services" className="px-7 py-3.5 bg-accent text-deep font-semibold text-sm rounded-full hover:shadow-lg hover:shadow-accent/25 hover:-translate-y-0.5 transition-all">
            Our services
          </a>
          <a href="#approach" className="px-7 py-3.5 text-txt-primary font-medium text-sm rounded-full border border-[--border-subtle] hover:border-txt-muted transition-colors">
            How we work
          </a>
        </div>
      </section>

      {/* STATS */}
      <div className="animate-fade-in-up animate-delay-4 mx-5 sm:mx-10 grid grid-cols-3 gap-px bg-[--border-subtle] rounded-[14px] overflow-hidden">
        {[
          { value: "15+", label: "Years SDET" },
          { value: "89", label: "MR Tests" },
          { value: "37", label: "AI Heuristics" },
        ].map((s) => (
          <div key={s.label} className="bg-card p-5 text-center">
            <div className="font-serif text-2xl font-medium text-txt-primary mb-1">{s.value}</div>
            <div className="text-[11px] text-txt-muted uppercase tracking-wider">{s.label}</div>
          </div>
        ))}
      </div>

      {/* SERVICES */}
      <section id="services" className="pt-14 sm:pt-[72px] px-5 sm:px-10">
        <div className="text-[11px] font-semibold text-accent uppercase tracking-[1.5px] mb-2.5">Services</div>
        <h2 className="font-serif text-[28px] font-medium leading-tight tracking-tight mb-2">AI quality, not just AI testing</h2>
        <p className="text-sm text-txt-secondary leading-relaxed mb-7">
          We don&apos;t bolt testing onto the end. We build quality into how your models learn, reason and respond.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-card border border-[--border-subtle] rounded-[14px] p-5 hover:border-[--border-accent] hover:bg-card-hover transition-all"
            >
              <div className={`w-10 h-10 rounded-[10px] flex items-center justify-center text-xl mb-3.5 ${s.iconBg}`}>
                {s.icon}
              </div>
              <h3 className="font-semibold text-[16px] mb-1.5 tracking-tight">{s.title}</h3>
              <p className="text-[13px] text-txt-secondary leading-relaxed">{s.desc}</p>
              {s.tag && (
                <span className="inline-block mt-3 px-2.5 py-1 text-[11px] font-medium rounded-full bg-accent-dim text-accent">
                  {s.tag}
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* APPROACH */}
      <section id="approach" className="pt-14 sm:pt-[72px] px-5 sm:px-10">
        <div className="text-[11px] font-semibold text-accent uppercase tracking-[1.5px] mb-2.5">Approach</div>
        <h2 className="font-serif text-[28px] font-medium leading-tight tracking-tight mb-2">RST meets AI evaluation</h2>
        <p className="text-sm text-txt-secondary leading-relaxed mb-7">
          Rapid Software Testing methodology applied to non-deterministic systems. We start from the oracle problem and work outwards.
        </p>

        <div className="flex flex-col">
          {approach.map((a) => (
            <div key={a.num} className="flex gap-4 py-5 border-b border-[--border-subtle] last:border-b-0">
              <div className="font-serif text-[28px] font-light text-txt-muted min-w-[36px]">{a.num}</div>
              <div>
                <h3 className="font-semibold text-[15px] mb-1">{a.title}</h3>
                <p className="text-[13px] text-txt-secondary leading-relaxed">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="pt-14 sm:pt-[72px] px-5 sm:px-10">
        <div className="text-[11px] font-semibold text-accent uppercase tracking-[1.5px] mb-2.5">Track record</div>
        <h2 className="font-serif text-[28px] font-medium leading-tight tracking-tight mb-2">Work that speaks</h2>
        <p className="text-sm text-txt-secondary leading-relaxed mb-7">Recent engagements and projects.</p>

        <div className="flex flex-col gap-3">
          {proofs.map((p) => (
            <div key={p.initial} className="bg-card border border-[--border-subtle] rounded-[14px] p-6">
              <blockquote className="font-serif text-[16px] italic font-light leading-relaxed text-txt-primary mb-4">
                &ldquo;{p.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-dim to-green/10 flex items-center justify-center text-sm font-semibold text-accent">
                  {p.initial}
                </div>
                <div>
                  <div className="text-[13px] font-semibold">{p.name}</div>
                  <div className="text-[12px] text-txt-muted">{p.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERTISE TAGS */}
      <div className="mx-5 sm:mx-10 mt-12 sm:mt-14 p-6 bg-gradient-to-br from-[rgba(234,179,96,0.08)] to-[rgba(92,184,122,0.06)] border border-[--border-accent] rounded-[14px]">
        <h3 className="font-serif text-xl font-medium mb-3">Built on real foundations</h3>
        <div className="flex flex-wrap gap-2">
          {tags.map((t) => (
            <span key={t} className="px-3 py-1.5 text-[12px] font-medium bg-white/[0.04] border border-[--border-subtle] rounded-full text-txt-secondary">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <section className="py-14 sm:py-[72px] px-5 sm:px-10 text-center">
        <h2 className="font-serif text-[28px] font-medium leading-tight mb-3">
          Let&apos;s talk about your AI quality problem
        </h2>
        <p className="text-sm text-txt-secondary leading-relaxed mb-6 max-w-md mx-auto">
          Whether you&apos;re building agents, fine-tuning models or shipping RAG pipelines &mdash; if you need someone who understands the oracle problem, we should talk.
        </p>
        <Link href="/contact" className="inline-block px-7 py-3.5 bg-accent text-deep font-semibold text-sm rounded-full hover:shadow-lg hover:shadow-accent/25 hover:-translate-y-0.5 transition-all">
          Start a conversation
        </Link>
      </section>
    </>
  );
}
