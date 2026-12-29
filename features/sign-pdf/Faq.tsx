"use client";
import { useState } from "react";
import { Disclosure } from "@/components/ui/Disclosure";
const questions = [
  {
    title: "Is it free to use?",
    answer: (
      <div className="space-y-4">
        <p>
          No. Zendocs is a recurring subscription service rather than a free
          tool. We offer a 3-day trial for ₹94.99 that includes 1,000 AI tokens,
          so AI usage during the trial is limited. If you cancel within those 3
          days, no further charges are made.
        </p>
        <p>
          If you continue past the trial, you'll be enrolled in our plan billed
          every 28 days at ₹1,899.99, which includes 10,000 AI tokens per
          billing period. The price may vary depending on promotional campaigns,
          taxes, or regional considerations. The exact price is displayed at
          sign-up before any charge is made.
        </p>
      </div>
    ),
  },
  {
    title: "How do I cancel my subscription?",
    answer: (
      <>
        Cancelling is straightforward and takes less than a minute. Visit our{" "}
        <a className="text-accent underline underline-offset-2" href="/help">
          Help Center
        </a>{" "}
        and follow the instructions. Your access continues until the end of your
        current billing period.
      </>
    ),
  },
  {
    title: "What if I'm not satisfied with a product?",
    answer: (
      <p>
        {
          "All fees are generally non-refundable, and purchasing a plan or subscription doesn't create an entitlement to a refund. In certain circumstances we may consider a request at our sole discretion; each request is assessed individually, and submitting one doesn't guarantee a refund. To submit a request, email "
        }
        <a className="text-accent" href="#offline-external">
          help@zendocs.com
        </a>
        {" or use "}
        <a className="text-accent" href="/help">
          zendocs.com/help
        </a>
        {
          " with your account email and transaction details. Where a refund is approved, it's processed within 3 business days to the original payment method."
        }
      </p>
    ),
  },
  {
    title: "Do I need to install software?",
    answer: (
      <p>
        No installation is needed. Zendocs is a web application accessible from
        any browser on any device with an internet connection.
      </p>
    ),
  },
  {
    title: "Are my documents safe with Zendocs?",
    answer: (
      <p>
        {
          "We don't sell or share your documents with third parties. To see how we handle your account data, read our "
        }
        <a
          className="text-accent underline underline-offset-2"
          href="/privacy-policy#advertising-partners"
        >
          Privacy Policy (§4.2)
        </a>
        .
      </p>
    ),
  },
  {
    title: "What features does Zendocs offer?",
    answer: (
      <div className="space-y-4">
        <p>
          Zendocs offers a wide range of editing tools and is especially popular
          for its PDF editing and conversion capabilities. With our PDF editor,
          you can:
        </p>
        <ul className="list-disc space-y-1 pl-6">
          <li>Annotate PDF files</li>
          <li>Fill out PDF forms</li>
          <li>Rotate PDF pages</li>
          <li>Organize PDF pages in order</li>
          <li>Delete PDF pages or add new ones</li>
          <li>Create PDF files from scratch</li>
          <li>Sign PDFs</li>
          <li>Password-protect PDF documents</li>
        </ul>
        <p>Beyond editing, you can also use Zendocs to:</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>Compress the size of your PDF files</li>
          <li>Split PDFs into individual pages</li>
          <li>Merge PDF files into one</li>
          <li>Fill in a wide range of government forms</li>
          <li>
            Use our library of legal templates for contracts, agreements, and
            other everyday documents
          </li>
        </ul>
        <p>
          And of course, you can convert files to and from the PDF format in
          seconds.
        </p>
      </div>
    ),
  },
];
export function Faq() {
  const [active, setActive] = useState(-1);
  return (
    <div className="cv-auto">
      <section className="py-16 lg:py-24">
        <div className="mx-auto w-full max-w-[clamp(1148px,83.333%_-_57.33px,1223px)] px-4 sm:px-6">
          <h2 className="text-foreground text-h2-sm md:text-4xl lg:text-h2 mx-auto pb-10 text-center leading-[1.15] font-medium tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="mx-auto w-full max-w-3xl">
            <div className="accordion w-full border-t border-hairline border-solid px-0">
              {questions.map(({ title, answer }, i) => (
                <Disclosure
                  key={title}
                  title={title}
                  expanded={active === i}
                  onToggle={() => setActive(active === i ? -1 : i)}
                >
                  {answer}
                </Disclosure>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
