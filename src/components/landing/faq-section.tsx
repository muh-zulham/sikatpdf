"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { tools } from "@/config/tools";
import { LANDING_TOOLS } from "@/config/landing-tools";
import { Reveal } from "./reveal";

const FAQ_ITEMS = [
  {
    question: "Is SikatPDF free?",
    answer:
      `SikatPDF offers a useful free tier with no required account and no watermark. Advanced features and higher processing capacity are planned for Pro. Pro is coming soon.`,
  },
  {
    question: "Do I need to create an account?",
    answer:
      "No. SikatPDF does not require signup, login, or an account. Open a tool and start working immediately.",
  },
  {
    question: "Do I need to upload my PDFs?",
    answer:
      "Tools that support browser-based processing handle your files locally on your device. Other tools may use different processing methods, so check the individual tool information.",
  },
  {
    question: "Does SikatPDF work on mobile?",
    answer:
      "Yes. SikatPDF works in modern mobile browsers. Some tools with heavy processing may work best on desktop devices with more memory.",
  },
  {
    question: "Can I use SikatPDF offline?",
    answer:
      "Once the page is loaded, some tools may continue to work offline depending on your browser. Full offline support is not guaranteed for all tools.",
  },
  {
    question: "What PDF tools are available?",
    answer:
      `The homepage highlights ${LANDING_TOOLS.length} featured tools. The complete directory lists ${tools.length} tools across organization, conversion, editing, security, forms, enhancement, and reading. Some tools may have different availability statuses.`,
  },
  {
    question: "Are my files stored?",
    answer:
      "When a tool processes files locally in your browser, those files remain on your device. Other tools may use different processing methods; check the individual tool information.",
  },
  {
    question: "Is there a file-size limit?",
    answer:
      "There is no single file-size limit for every tool. For browser-based processing, practical limits depend on the tool and your device's available memory.",
  },
  {
    question: "Can I process multiple files?",
    answer:
      "Yes. Tools like Merge PDF support multiple files. Other tools process one document at a time with options for multiple pages or outputs.",
  },
  {
    question: "Does SikatPDF work on Windows and Mac?",
    answer:
      "Yes. SikatPDF runs in any modern web browser on Windows, Mac, Linux, and mobile operating systems. No installation is required.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-24 bg-[var(--kp-bg)] relative">
      <div className="absolute inset-x-0 top-0 h-px bg-[var(--kp-border)]" aria-hidden="true" />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-12">
            <h2 className="kp-heading text-[var(--kp-text)] mb-3">Common questions</h2>
            <p className="text-[var(--kp-text-muted)]">Straight answers about how SikatPDF works.</p>
          </div>
        </Reveal>

        <div className="space-y-2">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={item.question} delay={index * 40}>
                <div
                  className={cn(
                    "rounded-xl border bg-[var(--kp-surface)] overflow-hidden transition-colors duration-200",
                    isOpen
                      ? "border-[var(--kp-accent)]/25 shadow-[var(--kp-shadow-xs)]"
                      : "border-[var(--kp-border)]"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--kp-accent)]"
                  >
                    <span className="text-sm font-semibold text-[var(--kp-text)] pr-2">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "w-5 h-5 shrink-0 text-[var(--kp-text-muted)] transition-transform duration-300 ease-out motion-reduce:transition-none",
                        isOpen && "rotate-180 text-[var(--kp-accent)]"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-4 text-sm text-[var(--kp-text-muted)] leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
