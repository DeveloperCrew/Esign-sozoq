"use client";
import { Check } from "lucide-react";

import { openPicker } from "./useUpload";
const benefits = [
  "Sign unlimited PDFs by drawing, typing, or uploading a signature",
  "Fill in dates and details on the same page before you sign",
  "Password-protect the signed copy before sending it",
  "Every signed file is saved to your account",
  "Sign from your phone, tablet, or laptop, no printing needed",
];
export function Trial() {
  return (
    <div className="cv-auto">
      <section className="py-16 lg:py-24 bg-background pt-24 pb-8 lg:pt-16 lg:pb-8">
        <div className="mx-auto w-full max-w-[clamp(1148px,83.333%_-_57.33px,1223px)] px-4 sm:px-6">
          <h2 className="text-foreground text-h2-sm md:text-4xl lg:text-h2 mx-auto text-center leading-[1.15] font-medium tracking-tight pb-3">
            Start Your 3 Day Trial
          </h2>
          <p className="text-muted mx-auto pb-10 text-center text-base max-w-[560px]">
            Sign PDFs, plus every other PDF tool, unlimited
          </p>
          <div className="border-hairline mx-auto w-full max-w-[480px] rounded-2xl border bg-white p-7">
            <div className="pb-4.5">
              <p className="text-foreground text-4xl font-semibold tracking-[-0.02em]">
                ₹94.99
                <span className="text-muted text-sm font-normal">
                  {" /3 days"}
                </span>
              </p>
              <p className="text-muted mt-1.5 text-sm">Introductory trial</p>
            </div>
            <div className="border-divider border-t pt-4.5">
              <p className="text-muted text-smd">
                {"then "}
                <span className="text-foreground font-semibold">₹1,899.99</span>
                * every 28 days
              </p>
              <p className="text-muted text-2sm mt-2 leading-relaxed">
                Auto-renews every 28 days after the 3-day trial. Cancel anytime.
              </p>
            </div>
            <ul className="border-divider mt-4.5 flex flex-col gap-3 border-t pt-4.5">
              {benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="text-body-long flex items-start gap-2.5 text-sm leading-[1.55]"
                >
                  <Check
                    className="text-foreground mt-[3px] size-3.5 shrink-0"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  {benefit}
                </li>
              ))}
            </ul>
            <button
              data-slot="button"
              className="button button--lg button--primary not-prose min-w-max gap-2 font-medium tracking-normal transition-all duration-75 ease-in-out rounded-full active:scale-[0.97] data-pressed:scale-[0.97] px-6 text-base [--button-bg-hover:color-mix(in_srgb,var(--accent)_90%,black)] [--button-bg-pressed:color-mix(in_srgb,var(--accent)_82%,black)] mt-5.5 h-[50px] min-h-[50px] w-full"
              type="button"
              tabIndex={0}
              onClick={openPicker}
            >
              Get Started
            </button>
          </div>
          <p className="text-muted text-2sm mx-auto mt-3 max-w-[480px] text-center">
            *Prices may vary depending on your country and current promotions.
          </p>
        </div>
      </section>
    </div>
  );
}
