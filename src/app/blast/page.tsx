import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";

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

export default function BlastPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <section className="mx-auto flex w-full max-w-[980px] flex-1 flex-col justify-center px-6 pt-28 pb-12 sm:px-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-[#EBE4D9] px-3 py-1 text-xs font-semibold text-[#D63B2F] dark:bg-[#211F1C]">
              Growth Blast
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#141312] dark:text-[#F5EFE6] sm:text-4xl">
              Launch &amp; scale faster
            </h1>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#D63B2F] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#B72D22]"
          >
            <span>Launch with us</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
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
    </main>
  );
}
