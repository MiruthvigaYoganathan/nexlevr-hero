import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";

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

export default function InternshipPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <section className="mx-auto flex w-full max-w-[980px] flex-1 flex-col justify-center px-6 pt-28 pb-12 sm:px-10">
        <div className="rounded-[32px] border border-[#E0D6C8] bg-[#FBF7F0] p-6 shadow-sm dark:border-[#34302B] dark:bg-[#1E1C1A] sm:p-10">
          <span className="inline-block rounded-full bg-[#D63B2F]/10 px-3 py-1 text-xs font-semibold text-[#D63B2F]">
            Remote Program
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#141312] dark:text-[#F5EFE6] sm:text-4xl">
            Free learn-by-doing internship
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5C564E] dark:text-[#B9B0A4] sm:text-base">
            Gain practical experience by completing real Nexlevr quests,
            shipping code to GitHub and Vercel, and earning a verified
            certificate.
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
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#141312] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#D63B2F] dark:bg-[#F5EFE6] dark:text-[#141312]"
            >
              <span>Apply / Contact</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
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
    </main>
  );
}
