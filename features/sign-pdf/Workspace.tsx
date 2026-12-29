"use client";
import { ArrowRight, PenLine, Plus } from "lucide-react";

import { useState } from "react";
import { Disclosure } from "@/components/ui/Disclosure";
const features = [
  {
    title: "Edit and convert PDFs",
    content: (
      <>
        <p>
          Edit text, reorder pages, add or remove content, and convert PDFs to
          Word, Excel, PowerPoint, and image formats - all directly in your
          browser, with formatting preserved and nothing to install.
        </p>
        <a
          className="text-muted hover:text-accent mt-4 inline-flex items-center gap-1.5 transition-colors"
          href="/edit-pdf"
        >
          Try the PDF editor
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </>
    ),
    background:
      "linear-gradient(110deg, #ddf1e7 0%, #f7fbf9 46%, #e3edf8 100%)",
    illustration: (
      <>
        <div className="border-hairline rounded-xl absolute box-border border bg-white shadow-(--shadow-paper) px-6 py-6 top-[9%] right-[-5%] bottom-[-6%] left-[11%] sm:pr-16 sm:pl-8">
          <div className="mb-6 flex items-center justify-between gap-3">
            <span className="text-foreground text-sm font-medium tracking-tight">
              Quarterly report.pdf
            </span>
            <span className="bg-skeleton-bar text-muted inline-flex items-center rounded-[4px] text-xs font-bold uppercase px-2 py-1 tracking-wide">
              PDF
            </span>
          </div>
          <div className="flex flex-col gap-3">
            <span
              className="bg-skeleton-bar h-2 rounded-full"
              style={{ width: "92%" }}
            />
            <span
              className="bg-skeleton-bar h-2 rounded-full"
              style={{ width: "78%" }}
            />
            <span
              className="bg-skeleton-bar h-2 rounded-full"
              style={{ width: "84%" }}
            />
            <span
              className="bg-skeleton-bar h-2 rounded-full"
              style={{ width: "60%" }}
            />
            <span
              className="bg-skeleton-bar h-2 rounded-full"
              style={{ width: "70%" }}
            />
            <span
              className="bg-skeleton-bar h-2 rounded-full"
              style={{ width: "44%" }}
            />
          </div>
        </div>
        <div className="border-hairline rounded-2xl absolute box-border w-[min(300px,62%)] border bg-white p-5 shadow-(--shadow-paper-accent) bottom-[8%] left-[5%] text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span className="bg-skeleton-bar text-muted inline-flex items-center text-xs font-bold uppercase rounded-md px-2.5 py-1 tracking-wide">
              PDF
            </span>
            <span
              aria-hidden="true"
              className="border-hairline animate-zd-bob flex size-6 shrink-0 items-center justify-center rounded-full border motion-reduce:animate-none"
            >
              <ArrowRight className="text-muted size-3" aria-hidden="true" />
            </span>
            <span className="bg-skeleton-bar text-muted inline-flex items-center text-xs font-bold uppercase rounded-md px-2.5 py-1 tracking-wide">
              DOCX
            </span>
          </div>
          <p className="text-muted mt-3.5 text-sm leading-relaxed">
            Formatting preserved
          </p>
        </div>
      </>
    ),
  },
  {
    title: "Fill and sign forms",
    content: (
      <>
        <p>
          Fill out and sign legal documents like W-9s, leases, bills of sale,
          and letters of recommendation - choose a ready-made template, complete
          it step by step, and add your signature without printing anything.
        </p>
        <a
          className="text-muted hover:text-accent mt-4 inline-flex items-center gap-1.5 transition-colors"
          href="/forms"
        >
          Browse legal forms
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </>
    ),
    background:
      "linear-gradient(110deg, #dfeafa 0%, #f6f9fe 46%, #e9e5f7 100%)",
    illustration: (
      <>
        <div className="border-hairline rounded-xl absolute box-border border bg-white shadow-(--shadow-paper) px-6 py-6 top-[16%] right-[12%] bottom-[-6%] left-[-5%] sm:pr-8 sm:pl-17">
          <div className="mb-6 flex items-center justify-between gap-3">
            <span className="text-foreground text-sm font-medium tracking-tight">
              Rental application
            </span>
            <span className="bg-skeleton-bar text-muted inline-flex h-6 items-center rounded-full px-3 text-xs font-medium">
              9 fields
            </span>
          </div>
          <div className="flex flex-col gap-4">
            <div>
              <span className="bg-skeleton-bar h-2 rounded-full block w-22" />
              <div className="border-hairline flex h-9 items-center rounded-lg border px-3 text-sm text-foreground mt-2">
                Maria Kowalski
              </div>
            </div>
            <div>
              <span className="bg-skeleton-bar h-2 rounded-full block w-16" />
              <div className="border-hairline flex h-9 items-center rounded-lg border px-3 text-sm mt-2">
                <span className="bg-skeleton-bar h-2 rounded-full w-30" />
              </div>
            </div>
            <div className="flex gap-3">
              <span className="border-hairline flex h-9 items-center rounded-lg border px-3 text-sm flex-1" />
              <span className="border-hairline flex h-9 items-center rounded-lg border px-3 text-sm flex-1" />
            </div>
          </div>
        </div>
        <div className="border-hairline rounded-2xl absolute box-border w-[min(300px,62%)] border bg-white p-5 shadow-(--shadow-paper-accent) right-[5%] bottom-[8%] animate-zd-float motion-reduce:animate-none">
          <p className="eyebrow-label">Signature</p>
          <p
            className="text-foreground mt-1.5 text-3xl leading-tight"
            style={
              {
                fontFamily: "var(--font-caveat), cursive",
              } as React.CSSProperties
            }
          >
            Maria Kowalski
          </p>
          <p className="border-hairline text-muted mt-2 border-t pt-2 text-xs">
            Signed Mar 4, 2026
          </p>
        </div>
      </>
    ),
  },
  {
    title: "Agreements from building blocks",
    content: (
      <>
        <p>
          Create contracts, agreements, and legal documents in minutes - pick
          what you need, fill in the details, and get a polished document
          without hiring a lawyer or starting from a blank page.
        </p>
        <a
          className="text-muted hover:text-accent mt-4 inline-flex items-center gap-1.5 transition-colors"
          href="/agreements"
        >
          Try the agreement builder
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </>
    ),
    background:
      "linear-gradient(110deg, #e6e4f9 0%, #f7f6fd 46%, #fbe9ef 100%)",
    illustration: (
      <>
        <div className="border-hairline rounded-xl absolute box-border border bg-white shadow-(--shadow-paper) px-6 py-6 top-[-5%] right-[-5%] bottom-[22%] left-[12%] sm:pt-14 sm:pr-16 sm:pl-8">
          <div className="mb-6 flex items-center justify-between gap-3">
            <span className="text-foreground text-sm font-medium tracking-tight">
              Service agreement
            </span>
            <span className="bg-skeleton-bar text-muted inline-flex h-6 items-center rounded-full px-3 text-xs font-medium">
              Draft
            </span>
          </div>
          <div className="flex flex-col gap-3">
            <div className="border-hairline rounded-lg border px-3.5 py-3">
              <p className="text-foreground text-xs font-medium">
                Scope of work
              </p>
              <span className="bg-skeleton-bar h-2 rounded-full mt-2 block w-[70%]" />
            </div>
            <div className="border-hairline rounded-lg border px-3.5 py-3">
              <p className="text-foreground text-xs font-medium">
                Payment terms
              </p>
              <span className="bg-skeleton-bar h-2 rounded-full mt-2 block w-[54%]" />
            </div>
            <div className="rounded-lg border px-3.5 py-3 border-tertiary animate-zd-bob border-dashed motion-reduce:animate-none">
              <p className="text-foreground text-xs font-medium">
                Late payment
              </p>
              <span className="bg-skeleton-bar h-2 rounded-full mt-2 block w-[62%]" />
            </div>
          </div>
        </div>
        <div className="border-hairline rounded-2xl absolute box-border w-[min(300px,62%)] border bg-white p-5 shadow-(--shadow-paper-accent) bottom-[6%] left-[5%]">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="bg-skeleton-bar rounded-xl flex size-10 shrink-0 items-center justify-center"
            >
              <Plus className="text-muted size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-foreground text-sm font-medium tracking-tight">
                Clause added
              </p>
              <p className="text-tertiary mt-0.5 text-xs">
                Late payment, section 4
              </p>
            </div>
          </div>
        </div>
      </>
    ),
  },
  {
    title: "Transcribe audio and video",
    content: (
      <>
        <p>
          Turn recordings into accurate, timestamped text - upload an audio or
          video file and get a clean, searchable transcript you can edit and
          export in minutes, no manual typing required.
        </p>
        <a
          className="text-muted hover:text-accent mt-4 inline-flex items-center gap-1.5 transition-colors"
          href="/transcribe-audio"
        >
          Try audio & video transcription
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </>
    ),
    background:
      "linear-gradient(110deg, #fbe9df 0%, #fdf6f2 46%, #f8e3ee 100%)",
    illustration: (
      <>
        <div className="border-hairline rounded-xl absolute box-border border bg-white shadow-(--shadow-paper) px-6 py-6 top-[-5%] right-[14%] bottom-[26%] left-[-5%] sm:pt-14 sm:pr-8 sm:pl-17">
          <div className="mb-6 flex items-center justify-between gap-3">
            <span className="text-foreground text-sm font-medium tracking-tight">
              team-standup.mp4
            </span>
            <span className="bg-skeleton-bar text-muted inline-flex h-6 items-center rounded-full px-3 text-xs font-medium">
              00:41
            </span>
          </div>
          <div aria-hidden="true" className="flex h-8 items-end gap-1">
            <span
              className="bg-foreground w-1.5 origin-bottom rounded-full opacity-20"
              style={{ height: "12px" }}
            />
            <span
              className="bg-foreground w-1.5 origin-bottom rounded-full opacity-40"
              style={{ height: "22px" }}
            />
            <span
              className="bg-foreground w-1.5 origin-bottom rounded-full opacity-20"
              style={{ height: "16px" }}
            />
            <span
              className="bg-foreground w-1.5 origin-bottom rounded-full animate-zd-eq motion-reduce:animate-none"
              style={{ height: "28px", animationDelay: "0s" }}
            />
            <span
              className="bg-foreground w-1.5 origin-bottom rounded-full animate-zd-eq motion-reduce:animate-none"
              style={{ height: "32px", animationDelay: "0.2s" }}
            />
            <span
              className="bg-foreground w-1.5 origin-bottom rounded-full animate-zd-eq motion-reduce:animate-none"
              style={{ height: "24px", animationDelay: "0.35s" }}
            />
            <span
              className="bg-foreground w-1.5 origin-bottom rounded-full opacity-40"
              style={{ height: "18px" }}
            />
            <span
              className="bg-foreground w-1.5 origin-bottom rounded-full opacity-20"
              style={{ height: "26px" }}
            />
            <span
              className="bg-foreground w-1.5 origin-bottom rounded-full opacity-40"
              style={{ height: "14px" }}
            />
            <span
              className="bg-foreground w-1.5 origin-bottom rounded-full opacity-20"
              style={{ height: "20px" }}
            />
          </div>
          <div className="mt-6">
            <div className="flex flex-col gap-3">
              <span
                className="bg-skeleton-bar h-2 rounded-full"
                style={{ width: "84%" }}
              />
              <span
                className="bg-skeleton-bar h-2 rounded-full"
                style={{ width: "58%" }}
              />
            </div>
          </div>
        </div>
        <div className="border-hairline rounded-2xl absolute box-border w-[min(300px,62%)] border bg-white p-5 shadow-(--shadow-paper-accent) right-[6%] bottom-[8%]">
          <div className="flex flex-col gap-3.5">
            <div className="flex items-center gap-3">
              <span className="bg-skeleton-bar text-muted inline-flex items-center rounded-[4px] text-xs font-bold uppercase shrink-0 px-2 py-1 tracking-wide">
                Speaker 1
              </span>
              <span className="bg-skeleton-bar h-2 rounded-full flex-1" />
            </div>
            <div className="flex items-center gap-3">
              <span className="bg-skeleton-bar text-muted inline-flex items-center rounded-[4px] text-xs font-bold uppercase shrink-0 px-2 py-1 tracking-wide">
                Speaker 2
              </span>
              <span className="bg-skeleton-bar h-2 rounded-full flex-1" />
            </div>
          </div>
        </div>
      </>
    ),
  },
  {
    title: "Humanize AI text",
    content: (
      <>
        <p>
          Paste in AI-generated text and get a natural, human-sounding rewrite
          that keeps your meaning intact - useful for essays, emails, or content
          that needs to pass AI-detection checks without losing your voice.
        </p>
        <a
          className="text-muted hover:text-accent mt-4 inline-flex items-center gap-1.5 transition-colors"
          href="/ai-humanizer"
        >
          Try the AI humanizer
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </>
    ),
    background:
      "linear-gradient(110deg, #ddf1e7 0%, #f7fbf9 46%, #e3edf8 100%)",
    illustration: (
      <>
        <div className="border-hairline rounded-xl absolute box-border border bg-white shadow-(--shadow-paper) px-6 py-6 top-[9%] right-[-5%] bottom-[-6%] left-[11%] sm:pr-16 sm:pl-8">
          <div className="mb-6 flex items-center justify-between gap-3">
            <span className="text-foreground text-sm font-medium tracking-tight">
              Blog draft.txt
            </span>
            <span className="bg-skeleton-bar text-muted inline-flex h-6 items-center rounded-full px-3 text-xs font-medium">
              Rewritten
            </span>
          </div>
          <p className="eyebrow-label">AI draft</p>
          <div className="mt-3">
            <div className="flex flex-col gap-3">
              <span
                className="bg-skeleton-bar h-2 rounded-full"
                style={{ width: "90%" }}
              />
              <span
                className="bg-skeleton-bar h-2 rounded-full"
                style={{ width: "72%" }}
              />
            </div>
          </div>
          <p className="eyebrow-label mt-6">Humanized</p>
          <div className="mt-3">
            <div className="flex flex-col gap-3">
              <span
                className="bg-skeleton-bar h-2 rounded-full"
                style={{ width: "84%" }}
              />
              <span
                className="bg-skeleton-bar h-2 rounded-full"
                style={{ width: "64%" }}
              />
              <span
                className="bg-skeleton-bar h-2 rounded-full"
                style={{ width: "76%" }}
              />
            </div>
          </div>
        </div>
        <div className="border-hairline rounded-2xl absolute box-border w-[min(300px,62%)] border bg-white p-5 shadow-(--shadow-paper-accent) bottom-[8%] left-[5%]">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="bg-skeleton-bar rounded-xl flex size-10 shrink-0 items-center justify-center animate-zd-float motion-reduce:animate-none"
            >
              <PenLine className="text-muted size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-foreground text-sm font-medium tracking-tight">
                Sounds like you
              </p>
              <p className="text-tertiary mt-0.5 text-xs">
                Natural rhythm and tone
              </p>
            </div>
          </div>
        </div>
      </>
    ),
  },
];
export function Workspace() {
  const [active, setActive] = useState(0);
  return (
    <div className="cv-auto">
      <div>
        <section className="py-10 sm:py-16 lg:py-24">
          <div className="mx-auto w-full max-w-[clamp(1148px,83.333%_-_57.33px,1223px)] px-4 sm:px-6">
            <h2 className="text-foreground text-h2-sm md:text-4xl lg:text-h2 mx-auto text-center leading-[1.15] font-medium tracking-tight pb-3">
              One Workspace for Every Document
            </h2>
            <p className="text-muted mx-auto max-w-2xl text-center text-base pb-8 md:pb-12">
              Edit, sign, build, transcribe, and humanize in one place
            </p>
            <div className="grid grid-cols-1 gap-10 md:items-start md:gap-16 md:grid-cols-[minmax(0,54%)_minmax(0,1fr)]">
              <div className="border-hairline relative hidden h-[430px] overflow-hidden rounded-2xl border md:block md:h-[520px]">
                {features.map(({ title, background, illustration }, i) => (
                  <div
                    key={title}
                    aria-hidden={active !== i}
                    inert={active !== i}
                    className={
                      "absolute inset-0 transition-opacity duration-300 ease-out motion-reduce:transition-none " +
                      (i === active
                        ? "opacity-100"
                        : "pointer-events-none opacity-0")
                    }
                    style={{ background }}
                  >
                    {illustration}
                  </div>
                ))}
              </div>
              <div className="w-full [overflow-anchor:none] md:max-w-[460px] md:pt-9">
                <div className="accordion border-hairline border-solid w-full border-t-0 px-0">
                  {features.map(
                    ({ title, content, background, illustration }, i) => (
                      <Disclosure
                        key={title}
                        title={title}
                        expanded={active === i}
                        onToggle={() => setActive(i)}
                        feature
                      >
                        <div>
                          {content}
                          <div
                            className="border-hairline relative mt-4 h-[320px] overflow-hidden rounded-2xl border md:hidden"
                            style={{ background }}
                          >
                            {illustration}
                          </div>
                        </div>
                      </Disclosure>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
