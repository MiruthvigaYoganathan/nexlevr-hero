"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  GraduationCap,
  Rocket,
  Sparkles,
  Trophy,
} from "lucide-react";

const PROOF_ITEMS = [
  {
    tag: "AI Agents",
    title: "Workflow Automation",
    desc: "Custom AI agents that streamline repetitive operations, lead capture, and internal support.",
    metric: "24/7 Active",
  },
  {
    tag: "Brand & Web",
    title: "High-Converting Sites",
    desc: "Modern Next.js & Tailwind web experiences designed to turn visitors into qualified leads.",
    metric: "Mobile-First",
  },
  {
    tag: "Products",
    title: "Custom AI Platforms",
    desc: "Tailored dashboards and AI tools built directly on your business data and workflows.",
    metric: "Built to Scale",
  },
];

const BLAST_ITEMS = [
  {
    label: "Growth",
    title: "AI Marketing Campaigns",
    desc: "Data-driven launch strategies combining creative storytelling with rapid testing.",
  },
  {
    label: "Creative",
    title: "Brand Launch Films",
    desc: "Cinematic hero visuals and product storytelling built for the modern AI era.",
  },
  {
    label: "Distribution",
    title: "Social & Funnel Systems",
    desc: "Coordinated content pipelines that convert attention into measurable pipeline.",
  },
];

const QUEST_LIST = [
  {
    id: "q1",
    xp: "+100 XP",
    title: "Rebuild a Nexlevr section",
    desc: "Copy one section of nexlevr.janeeshp.com in Next.js and Tailwind CSS, responsive down to phone width.",
  },
  {
    id: "q2",
    xp: "+125 XP",
    title: "Ship a live interactive feature",
    desc: "Add real navigation, dark mode, or interactive UI state and deploy a working preview link.",
  },
  {
    id: "q3",
    xp: "+150 XP",
    title: "Publish your proof of work",
    desc: "Share your GitHub repo and deployed Vercel URL publicly and tag Nexlevr to claim your certificate.",
  },
];

const INTERNSHIP_STEPS = [
  {
    step: "01",
    title: "Build in public",
    desc: "Complete hands-on quests using modern tools like Next.js, TypeScript, and AI assistants.",
  },
  {
    step: "02",
    title: "Submit real proof",
    desc: "Deploy your projects to Vercel and share clean GitHub repositories.",
  },
  {
    step: "03",
    title: "Earn your certificate",
    desc: "Finish the core quests to qualify for remote learn-by-doing internship recognition.",
  },
];

type SectionProps = {
  onOpenCall: () => void;
};

export function ProofSection({ onOpenCall }: SectionProps) {
  return (
    <section className="mx-auto flex w-full max-w-[980px] flex-1 flex-col justify-center px-6 pt-28 pb-12 sm:px-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBE4D9] px-3 py-1 text-xs font-semibold text-[#D63B2F] dark:bg-[#211F1C]">
            <Sparkles className="h-3.5 w-3.5" />
            Proof of Work
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#141312] dark:text-[#F5EFE6] sm:text-4xl">
            What Nexlevr ships
          </h1>
        </div>
        <button
          type="button"
          onClick={onOpenCall}
          className="inline-flex items-center gap-2 rounded-full bg-[#141312] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#D63B2F] dark:bg-[#F5EFE6] dark:text-[#141312]"
        >
          <span>Discuss a project</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {PROOF_ITEMS.map((item) => (
          <div
            key={item.title}
            className="flex flex-col justify-between rounded-[28px] border border-[#E0D6C8] bg-[#FBF7F0] p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#D63B2F]/40 dark:border-[#34302B] dark:bg-[#1E1C1A]"
          >
            <div>
              <span className="rounded-full bg-[#EBE4D9] px-2.5 py-1 text-xs font-semibold text-[#141312] dark:bg-[#2A2622] dark:text-[#F5EFE6]">
                {item.tag}
              </span>
              <h2 className="mt-4 text-xl font-bold text-[#141312] dark:text-[#F5EFE6]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5C564E] dark:text-[#B9B0A4]">
                {item.desc}
              </p>
            </div>
            <p className="mt-6 text-xs font-bold uppercase tracking-wider text-[#D63B2F]">
              {item.metric}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function BlastSection({ onOpenCall }: SectionProps) {
  return (
    <section className="mx-auto flex w-full max-w-[980px] flex-1 flex-col justify-center px-6 pt-28 pb-12 sm:px-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBE4D9] px-3 py-1 text-xs font-semibold text-[#D63B2F] dark:bg-[#211F1C]">
            <Rocket className="h-3.5 w-3.5" />
            Growth Blast
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#141312] dark:text-[#F5EFE6] sm:text-4xl">
            Launch &amp; scale faster
          </h1>
        </div>
        <button
          type="button"
          onClick={onOpenCall}
          className="inline-flex items-center gap-2 rounded-full bg-[#D63B2F] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#B72D22]"
        >
          <span>Launch with us</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {BLAST_ITEMS.map((item) => (
          <div
            key={item.title}
            className="rounded-[28px] border border-[#E0D6C8] bg-[#FBF7F0] p-6 shadow-sm dark:border-[#34302B] dark:bg-[#1E1C1A]"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-[#D63B2F]">
              {item.label}
            </span>
            <h2 className="mt-3 text-xl font-bold text-[#141312] dark:text-[#F5EFE6]">
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C564E] dark:text-[#B9B0A4]">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function TasksSection() {
  const [completed, setCompleted] = useState<string[]>(["q1"]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("nexlevr_completed_quests");
      if (saved) setCompleted(JSON.parse(saved));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleQuest = (id: string) => {
    setCompleted((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem("nexlevr_completed_quests", JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <section className="mx-auto flex w-full max-w-[980px] flex-1 flex-col justify-center px-6 pt-28 pb-12 sm:px-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4B433]/25 px-3 py-1 text-xs font-semibold text-[#141312] dark:bg-[#F4B433]/20 dark:text-[#F4B433]">
            <Trophy className="h-3.5 w-3.5" />
            Student Quests
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#141312] dark:text-[#F5EFE6] sm:text-4xl">
            Learn by building
          </h1>
        </div>
        <span className="rounded-full border border-[#E0D6C8] bg-[#EBE4D9] px-4 py-1.5 text-sm font-bold text-[#141312] dark:border-[#34302B] dark:bg-[#211F1C] dark:text-[#F5EFE6]">
          {completed.length} / {QUEST_LIST.length} Completed
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {QUEST_LIST.map((quest) => {
          const isDone = completed.includes(quest.id);
          return (
            <button
              key={quest.id}
              type="button"
              onClick={() => toggleQuest(quest.id)}
              className={`flex w-full items-start justify-between gap-4 rounded-[24px] border p-5 text-left transition ${
                isDone
                  ? "border-[#141312] bg-[#EBE4D9]/90 dark:border-[#F4B433]/60 dark:bg-[#24211E]"
                  : "border-[#E0D6C8] bg-[#FBF7F0] hover:border-[#D63B2F]/40 dark:border-[#34302B] dark:bg-[#1E1C1A]"
              }`}
            >
              <div className="flex items-start gap-3.5">
                {isDone ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D63B2F]" />
                ) : (
                  <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#9B9286]" />
                )}
                <div>
                  <h2 className="text-base font-bold text-[#141312] dark:text-[#F5EFE6] sm:text-lg">
                    {quest.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#5C564E] dark:text-[#B9B0A4]">
                    {quest.desc}
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-[#F4B433] px-3 py-1 text-xs font-extrabold text-[#141312]">
                {quest.xp}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export function InternshipSection({ onOpenCall }: SectionProps) {
  return (
    <section className="mx-auto flex w-full max-w-[980px] flex-1 flex-col justify-center px-6 pt-28 pb-12 sm:px-10">
      <div className="rounded-[32px] border border-[#E0D6C8] bg-[#FBF7F0] p-6 shadow-sm dark:border-[#34302B] dark:bg-[#1E1C1A] sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D63B2F]/10 px-3 py-1 text-xs font-semibold text-[#D63B2F]">
          <GraduationCap className="h-3.5 w-3.5" />
          Remote Program
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#141312] dark:text-[#F5EFE6] sm:text-4xl">
          Free learn-by-doing internship
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5C564E] dark:text-[#B9B0A4] sm:text-base">
          Gain practical experience by completing real Nexlevr quests, shipping
          code to GitHub and Vercel, and earning a verified certificate.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {INTERNSHIP_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#E0D6C8] bg-[#F5EFE6] p-5 dark:border-[#34302B] dark:bg-[#141312]"
            >
              <span className="text-xs font-extrabold text-[#D63B2F]">
                STEP {item.step}
              </span>
              <h2 className="mt-2 text-lg font-bold text-[#141312] dark:text-[#F5EFE6]">
                {item.title}
              </h2>
              <p className="mt-1.5 text-sm text-[#5C564E] dark:text-[#B9B0A4]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onOpenCall}
            className="inline-flex items-center gap-2 rounded-full bg-[#141312] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#D63B2F] dark:bg-[#F5EFE6] dark:text-[#141312]"
          >
            <span>Apply / Contact</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <a
            href="https://nexlevr.janeeshp.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#E0D6C8] bg-[#EBE4D9]/80 px-6 py-3 text-sm font-semibold text-[#141312] transition hover:bg-[#E2D9CB] dark:border-[#34302B] dark:bg-[#2A2622] dark:text-[#F5EFE6]"
          >
            <span>Official portal</span>
          </a>
        </div>
      </div>
    </section>
  );
}
