import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <section className="mx-auto flex w-full max-w-[640px] flex-1 flex-col justify-center px-6 pt-28 pb-12 sm:px-10">
        <div className="rounded-[32px] border border-[#E0D6C8] bg-[#FBF7F0] p-6 shadow-sm dark:border-[#34302B] dark:bg-[#1E1C1A] sm:p-10">
          <span className="inline-block rounded-full bg-[#D63B2F]/10 px-3 py-1 text-xs font-semibold text-[#D63B2F]">
            Contact
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#141312] dark:text-[#F5EFE6] sm:text-4xl">
            Talk with Nexlevr
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#5C564E] dark:text-[#B9B0A4] sm:text-base">
            Reach out directly for AI automation projects, websites, growth
            campaigns, or student internship questions.
          </p>

          <div className="mt-7 flex flex-col gap-3">
            <a
              href="https://wa.me/917603914829"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-2xl bg-[#141312] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#2A2622] dark:bg-[#F5EFE6] dark:text-[#141312]"
            >
              <span className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp · +91 76039 14829</span>
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href="mailto:nexlevr@janeeshp.com"
              className="flex items-center justify-between rounded-2xl border border-[#E0D6C8] bg-[#EBE4D9]/80 px-5 py-4 text-sm font-semibold text-[#141312] transition hover:bg-[#E2D9CB] dark:border-[#34302B] dark:bg-[#2A2622] dark:text-[#F5EFE6]"
            >
              <span className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#D63B2F]" />
                <span>nexlevr@janeeshp.com</span>
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href="https://nexlevr.janeeshp.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-2xl border border-[#E0D6C8] bg-transparent px-5 py-3.5 text-sm font-medium text-[#5C564E] transition hover:bg-[#EBE4D9]/60 hover:text-[#141312] dark:border-[#34302B] dark:text-[#C5BEB3] dark:hover:bg-[#2A2622]"
            >
              <span>Visit nexlevr.janeeshp.com</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-7">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#5C564E] transition hover:text-[#141312] dark:text-[#C5BEB3] dark:hover:text-[#F5EFE6]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Nexus</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
