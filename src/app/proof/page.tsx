import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";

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

export default function ProofPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <section className="mx-auto flex w-full max-w-[980px] flex-1 flex-col justify-center px-6 pt-28 pb-12 sm:px-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-[#EBE4D9] px-3 py-1 text-xs font-semibold text-[#D63B2F] dark:bg-[#211F1C]">
              Proof of Work
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#141312] dark:text-[#F5EFE6] sm:text-4xl">
              What Nexlevr ships
            </h1>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#141312] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#D63B2F] dark:bg-[#F5EFE6] dark:text-[#141312]"
          >
            <span>Discuss a project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PROOF_ITEMS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-[28px] border border-[#E0D6C8] bg-[#FBF7F0] p-6 shadow-sm dark:border-[#34302B] dark:bg-[#1E1C1A]"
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
    </main>
  );
}
