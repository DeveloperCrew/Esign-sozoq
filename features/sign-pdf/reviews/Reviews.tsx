"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { reviews } from "./reviewData";
import { useCarousel } from "./useCarousel";
const controlClass =
  "button button--icon-only button--sm button--outline not-prose gap-2 font-medium tracking-normal transition-all duration-75 ease-in-out rounded-full active:scale-[0.97] data-pressed:scale-[0.97] text-sm [--button-bg:#ffffff] [--button-bg-hover:#f7f7f7] [--button-bg-pressed:#f2f2f2] [--button-fg:var(--foreground)] data-hovered:border-hairline-strong px-0 pointer-coarse:min-h-11 pointer-coarse:min-w-11 border-hairline hover:border-hairline-strong h-9 w-9 min-w-9 bg-white text-foreground [&_svg]:h-4.5 [&_svg]:w-4.5";
export function Reviews() {
  const { track, prev, next } = useCarousel(reviews.length);
  return (
    <div className="cv-auto">
      <section className="py-16 lg:py-24" id="reviews">
        <div className="mx-auto w-full max-w-[clamp(1148px,83.333%_-_57.33px,1223px)] px-4 sm:px-6">
          <div className="mx-auto w-full max-w-7xl">
            <div className="flex w-full flex-col">
              <h2 className="text-foreground md:text-h2 mx-auto pb-7 text-center text-3xl leading-[1.15] font-medium tracking-tight capitalize">
                What our users are saying
              </h2>
              <div className="flex items-center justify-end gap-4">
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    data-slot="button"
                    className={controlClass}
                    type="button"
                    aria-label="Previous reviews"
                    {...prev}
                  >
                    <ChevronLeft aria-hidden="true" />
                  </button>
                  <button
                    data-slot="button"
                    className={controlClass}
                    type="button"
                    tabIndex={0}
                    aria-label="Next reviews"
                    {...next}
                  >
                    <ChevronRight aria-hidden="true" />
                  </button>
                </div>
              </div>
              <div className="mt-4 w-full overflow-hidden">
                <div className="flex select-none review-track" {...track}>
                  {reviews.map(({ rating, title, body, author }) => (
                    <div className="shrink-0 px-2" key={author}>
                      <div className="border-hairline relative flex h-full min-h-[240px] w-full flex-col gap-3 overflow-hidden rounded-2xl border bg-white p-6 has-[a:focus-visible]:outline-foreground has-[a:focus-visible]:outline-2 has-[a:focus-visible]:-outline-offset-2">
                        <div className="flex w-full shrink-0 items-center justify-between gap-2">
                          <div className="flex items-center gap-0.5 sm:gap-1">
                            {Array.from({ length: 5 }, (_, i) => (
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 20 20"
                                key={i}
                                className={
                                  i < rating
                                    ? "h-5 w-5 sm:h-6 sm:w-6 text-brand-trustpilot"
                                    : "h-5 w-5 sm:h-6 sm:w-6 text-[#DCDCE6]"
                                }
                              >
                                <rect
                                  width="20"
                                  height="20"
                                  fill="currentColor"
                                  rx="2"
                                />
                                <path
                                  fill="#fff"
                                  d="m10 3.5 1.55 4.77h4.95l-4.03 2.93 1.55 4.77L10 13.04l-4.02 2.93 1.55-4.77L3.5 8.27h4.95z"
                                />
                              </svg>
                            ))}
                          </div>
                          <span
                            className="chip chip--default chip--tertiary max-w-fit rounded-full py-0 whitespace-nowrap text-2sm text-muted flex h-auto items-center gap-1.5 bg-transparent px-0"
                            data-slot="chip"
                          >
                            <span className="bg-tertiary flex h-4 w-4 shrink-0 items-center justify-center rounded-full">
                              <svg
                                width="10"
                                height="10"
                                viewBox="0 0 12 12"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M2.5 6.2l2.2 2.2 4.6-4.8"
                                  stroke="white"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </span>
                            <span className="underline">Invited</span>
                          </span>
                        </div>
                        <a
                          className="flex w-full flex-auto flex-col gap-2 before:absolute before:inset-0 focus-visible:outline-none"

                          rel="noopener noreferrer"
                          draggable="false"
                          href="#offline-external"
                        >
                          <p className="text-foreground text-base leading-snug font-medium">
                            {title}
                          </p>
                          <p className="text-smd text-muted line-clamp-4">
                            {body}
                          </p>
                        </a>
                        <p className="text-foreground mt-auto text-sm font-medium">
                          {author}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-8">
                <div className="flex flex-col items-center gap-3 text-center">
                  <p className="text-brand-trustpilot-body text-sm">
                    {"Rated "}
                    <span className="text-brand-trustpilot-ink font-semibold">
                      3.9
                    </span>
                    {" / 5 based on "}
                    <a
                      href="#offline-external"

                      rel="noopener noreferrer"
                      className="text-brand-trustpilot-ink font-semibold underline underline-offset-2"
                    >
                      9,959 reviews
                    </a>
                    . Showing our 4 and 5 star reviews
                  </p>
                  <div className="flex items-center gap-1.5">
                    <svg
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12 1.6l2.7 6.4 6.9.5-5.3 4.5 1.7 6.7L12 16.5 6 19.7l1.7-6.7L2.4 8.5l6.9-.5L12 1.6z"
                        fill="#00b67a"
                      />
                    </svg>
                    <span className="font-bold text-xl sm:text-2xl text-brand-trustpilot-ink">
                      Trustpilot
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
