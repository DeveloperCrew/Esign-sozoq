import { Download, Mail, PenLine, Share2 } from "lucide-react";
export function Steps() {
  return (
    <div className="cv-auto">
      <section className="py-16 lg:py-24 pt-12 lg:pt-12">
        <div className="mx-auto w-full max-w-[clamp(1148px,83.333%_-_57.33px,1223px)] px-4 sm:px-6">
          <h2 className="text-foreground text-h2-sm md:text-4xl lg:text-h2 mx-auto pb-10 text-center leading-[1.15] font-medium tracking-tight">
            Start in 3 easy steps
          </h2>
          <ol className="sm:hidden">
            <li className="flex gap-4">
              <div className="flex flex-col items-center">
                <span
                  aria-hidden="true"
                  className="border-hairline text-foreground flex size-7 shrink-0 items-center justify-center rounded-full border text-sm tabular-nums"
                >
                  1
                </span>
                <span
                  aria-hidden="true"
                  className="bg-hairline my-1.5 w-px flex-1"
                />
              </div>
              <div className="flex flex-col gap-1.5 pt-0.5 pb-7">
                <p className="text-foreground text-base font-medium tracking-tight">
                  Upload your file
                </p>
                <p className="text-muted text-sm leading-[1.65]">
                  Upload the document that you want to edit or convert
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="flex flex-col items-center">
                <span
                  aria-hidden="true"
                  className="border-hairline text-foreground flex size-7 shrink-0 items-center justify-center rounded-full border text-sm tabular-nums"
                >
                  2
                </span>
                <span
                  aria-hidden="true"
                  className="bg-hairline my-1.5 w-px flex-1"
                />
              </div>
              <div className="flex flex-col gap-1.5 pt-0.5 pb-7">
                <p className="text-foreground text-base font-medium tracking-tight">
                  Add your signature
                </p>
                <p className="text-muted text-sm leading-[1.65]">
                  Draw, upload, or type your signature
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="flex flex-col items-center">
                <span
                  aria-hidden="true"
                  className="border-hairline text-foreground flex size-7 shrink-0 items-center justify-center rounded-full border text-sm tabular-nums"
                >
                  3
                </span>
              </div>
              <div className="flex flex-col gap-1.5 pt-0.5">
                <p className="text-foreground text-base font-medium tracking-tight">
                  Download or share
                </p>
                <p className="text-muted text-sm leading-[1.65]">
                  Download or share the modified file in the format that you
                  need
                </p>
              </div>
            </li>
          </ol>
          <div className="hidden grid-cols-3 gap-6 sm:grid">
            <div
              className="card card--default rounded-2xl border-hairline bg-surface border-1 shadow-none transition-all duration-200 ease-in-out motion-reduce:transition-none hover:border-hairline-strong hover:shadow-(--shadow-card-hover) flex flex-col items-center justify-center gap-0 overflow-hidden p-0 w-full max-w-none"
              data-slot="card"
            >
              <div
                className="card__content flex w-full flex-col items-center gap-0 p-0 text-center"
                data-slot="card-content"
              >
                <div className="border-hairline bg-surface-preview relative w-full overflow-hidden border-b aspect-[384/230]">
                  <div className="absolute inset-0 h-full w-full [&>svg]:h-full [&>svg]:w-full">
                    <div
                      aria-hidden="true"
                      className="relative flex h-full w-full justify-center overflow-hidden px-8 pt-6 scene-wash-1"
                    >
                      <div className="border-hairline flex w-full max-w-[340px] flex-col gap-2.5 rounded-t-xl shadow-(--shadow-paper) border border-b-0 bg-white px-4 pt-3.5">
                        <div className="border-accent/50 bg-accent/5 flex items-center justify-between rounded-lg border border-dashed px-2.5 py-3">
                          <span className="text-muted text-xs">
                            Drop your file here
                          </span>
                          <span className="bg-muted animate-zd-caret h-3 w-px" />
                        </div>
                        <span
                          className="bg-skeleton-bar block h-2 shrink-0 rounded-full"
                          style={{ width: "100%" }}
                        />
                        <span
                          className="bg-skeleton-bar block h-2 shrink-0 rounded-full"
                          style={{ width: "78%" }}
                        />
                        <span
                          className="bg-skeleton-bar block h-2 shrink-0 rounded-full"
                          style={{ width: "62%" }}
                        />
                      </div>
                      <div className="border-hairline absolute flex items-center gap-1.5 rounded-lg border bg-white px-2.5 py-1.5 shadow-(--shadow-paper-accent) animate-zd-float top-5 right-[12%] rotate-2">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-file-text text-muted size-3"
                          aria-hidden="true"
                        >
                          <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                          <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                          <path d="M10 9H8" />
                          <path d="M16 13H8" />
                          <path d="M16 17H8" />
                        </svg>
                        <span className="text-foreground text-xs font-semibold whitespace-nowrap">
                          your file.pdf
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex w-full items-center p-6">
                  <div className="flex w-full flex-col items-start gap-1.5 text-left">
                    <p className="text-foreground text-base tracking-tight font-semibold">
                      <span className="text-muted mr-1">1.</span>Upload your
                      file
                    </p>
                    <p className="text-muted text-sm leading-[1.65]">
                      Upload the document that you want to edit or convert
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="card card--default rounded-2xl border-hairline bg-surface border-1 shadow-none transition-all duration-200 ease-in-out motion-reduce:transition-none hover:border-hairline-strong hover:shadow-(--shadow-card-hover) flex flex-col items-center justify-center gap-0 overflow-hidden p-0 w-full max-w-none"
              data-slot="card"
            >
              <div
                className="card__content flex w-full flex-col items-center gap-0 p-0 text-center"
                data-slot="card-content"
              >
                <div className="border-hairline bg-surface-preview relative w-full overflow-hidden border-b aspect-[384/230]">
                  <div className="absolute inset-0 h-full w-full [&>svg]:h-full [&>svg]:w-full">
                    <div
                      aria-hidden="true"
                      className="relative flex h-full w-full justify-center overflow-hidden px-8 items-center py-6 scene-wash-2"
                    >
                      <div className="border-hairline flex w-full max-w-[300px] flex-col gap-2.5 rounded-xl shadow-(--shadow-paper) border bg-white px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                            <PenLine className="size-3" aria-hidden="true" />
                          </span>
                          <span className="text-foreground text-xs font-semibold">
                            Draw your signature
                          </span>
                        </div>
                        <svg
                          viewBox="0 0 150 56"
                          fill="none"
                          className="h-13 w-full"
                          preserveAspectRatio="xMidYMid meet"
                        >
                          <path
                            d="M12 42 C18 14 28 8 31 18 C34 28 24 40 20 38 C16 36 30 26 42 24 C50 23 48 34 56 32 C62 30 62 22 70 21 C78 20 76 32 86 30 C94 28 96 18 108 16 C118 14 122 24 138 14"
                            className="stroke-foreground animate-zd-draw [stroke-dasharray:100]"
                            strokeWidth="2"
                            strokeLinecap="round"
                            pathLength="100"
                          />
                        </svg>
                        <div className="border-divider flex gap-2 border-t pt-2.5">
                          <span className="border-hairline text-muted flex h-6.5 flex-1 items-center justify-center rounded-full border text-xs">
                            Cancel
                          </span>
                          <span className="bg-accent/10 text-accent flex h-6.5 items-center justify-center rounded-full text-xs font-semibold flex-1">
                            Save
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex w-full items-center p-6">
                  <div className="flex w-full flex-col items-start gap-1.5 text-left">
                    <p className="text-foreground text-base tracking-tight font-semibold">
                      <span className="text-muted mr-1">2.</span>Add your
                      signature
                    </p>
                    <p className="text-muted text-sm leading-[1.65]">
                      Draw, upload, or type your signature
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="card card--default rounded-2xl border-hairline bg-surface border-1 shadow-none transition-all duration-200 ease-in-out motion-reduce:transition-none hover:border-hairline-strong hover:shadow-(--shadow-card-hover) flex flex-col items-center justify-center gap-0 overflow-hidden p-0 w-full max-w-none"
              data-slot="card"
            >
              <div
                className="card__content flex w-full flex-col items-center gap-0 p-0 text-center"
                data-slot="card-content"
              >
                <div className="border-hairline bg-surface-preview relative w-full overflow-hidden border-b aspect-[384/230]">
                  <div className="absolute inset-0 h-full w-full [&>svg]:h-full [&>svg]:w-full">
                    <div
                      aria-hidden="true"
                      className="relative flex h-full w-full justify-center overflow-hidden px-8 pt-6 scene-wash-3"
                    >
                      <div className="border-hairline flex w-full max-w-[340px] flex-col gap-2.5 rounded-t-xl shadow-(--shadow-paper) border border-b-0 bg-white px-4 pt-3.5">
                        <div className="flex items-center gap-2">
                          <span className="bg-skeleton-bar size-5.5 shrink-0 rounded-full" />
                          <span className="text-muted text-xs">
                            your file.pdf
                          </span>
                        </div>
                        <span
                          className="bg-skeleton-bar block h-2 shrink-0 rounded-full"
                          style={{ width: "100%" }}
                        />
                        <span
                          className="bg-skeleton-bar block h-2 shrink-0 rounded-full"
                          style={{ width: "84%" }}
                        />
                        <span
                          className="bg-skeleton-bar block h-2 shrink-0 rounded-full"
                          style={{ width: "100%" }}
                        />
                        <span
                          className="bg-skeleton-bar block h-2 shrink-0 rounded-full"
                          style={{ width: "70%" }}
                        />
                      </div>
                      <div className="border-hairline absolute top-[36%] left-1/2 flex max-w-[min(calc(100%-1rem),300px)] -translate-x-1/2 items-center gap-0.5 rounded-full border bg-white p-1 shadow-(--shadow-paper-accent)">
                        <span className="flex h-8.5 items-center gap-1 rounded-full px-2 text-xs font-semibold whitespace-nowrap text-muted">
                          <Mail className="size-3.5" aria-hidden="true" />
                          Email
                        </span>
                        <span className="flex h-8.5 items-center gap-1 rounded-full px-2 text-xs font-semibold whitespace-nowrap text-muted">
                          <Share2 className="size-3.5" aria-hidden="true" />
                          Share
                        </span>
                        <span className="flex h-8.5 items-center gap-1 rounded-full px-2 text-xs font-semibold whitespace-nowrap bg-accent/10 text-accent">
                          <Download className="size-3.5" aria-hidden="true" />
                          Download
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex w-full items-center p-6">
                  <div className="flex w-full flex-col items-start gap-1.5 text-left">
                    <p className="text-foreground text-base tracking-tight font-semibold">
                      <span className="text-muted mr-1">3.</span>Download or
                      share
                    </p>
                    <p className="text-muted text-sm leading-[1.65]">
                      Download or share the modified file in the format that you
                      need
                    </p>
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
