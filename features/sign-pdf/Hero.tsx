"use client";
import { Upload } from "lucide-react";

import { useUpload } from "./useUpload";
const stats = [
  { value: "1.1M", label: "documents signed", dir: "auto" },
  { value: "22M", label: "files processed", dir: "auto" },
  { value: "40+", label: "countries", dir: "ltr" },
];
export function Hero() {
  const { input, selectFile, dropzone, browse, showSticky, trigger, overlay } =
    useUpload();
  return (
    <div>
      <section
        className="lg:py-24 relative md:overflow-hidden bg-background py-10 xs:py-16 md:pt-20 lg:pt-24"
        id="file-upload"
      >
        <div className="mx-auto w-full max-w-[clamp(1148px,83.333%_-_57.33px,1223px)] px-4 sm:px-6">
          <div className="relative z-20 mx-auto flex w-full flex-col items-center gap-10">
            <div>
              <div className="flex flex-col gap-4">
                <div className="text-center text-h1-sm md:text-h1 font-semibold tracking-tight text-balance mx-auto">
                  <h1 className="text-foreground">
                    Sign PDF Documents Securely in Seconds
                  </h1>
                </div>
                <div className="mx-auto max-w-[640px] text-center whitespace-pre-line text-muted text-base">
                  <p>Add your signature to a PDF.</p>
                </div>
              </div>
            </div>
            <div className="flex w-full items-center justify-center">
              <div
                data-slot="file-upload"
                className="relative flex-col gap-2 flex h-full w-full max-w-full cursor-pointer"
              >
                <div className="h-full w-full cursor-pointer">
                  <div
                    role="region"
                    id="upload-area"
                    aria-controls="document-input"
                    data-slot="file-upload-dropzone"
                    tabIndex={0}
                    className="hover:bg-neutral-tint/30 focus-visible:border-focus/50 data-[invalid]:border-danger data-[invalid]:ring-danger/20 relative outline-none select-none data-[disabled]:pointer-events-none file-dropzone group border-foreground/25 hover:border-foreground/35 data-[dragging]:border-accent/50 shadow-(--shadow-dropzone) flex h-[372px] w-full flex-col items-center justify-center gap-3.5 rounded-2xl border-2 border-dashed bg-white p-6 transition-all duration-200"
                    aria-label="File upload"
                    {...dropzone}
                  >
                    <div className="flex w-full flex-col items-center gap-2">
                      <div className="flex w-full flex-col items-center justify-center gap-3 text-center group-data-[dragging]:hidden">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          className="size-10 text-black/80 sm:size-12"
                        >
                          <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.5"
                            d="M13.5 3H8C6.34 3 5 4.34 5 6v12c0 1.66 1.34 3 3 3h4m1.5-18L19 8.625M13.5 3v4.625a1 1 0 0 0 1 1H19m0 0v3.2"
                          />
                          <path
                            stroke="#3A74D4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.5"
                            d="M16.48 21v-6m0 0 3.48 3.5M16.48 15 13 18.5"
                          />
                        </svg>
                        <div className="text-center font-medium text-foreground text-base tracking-tight">
                          <span className="block sm:hidden">
                            Tap here to upload file
                          </span>
                          <span className="hidden sm:block">
                            Drop file here to upload
                          </span>
                          <div className="hidden w-full items-center gap-2 sm:flex">
                            <div
                              className="h-px min-w-8 flex-1 bg-hairline"
                              aria-hidden="true"
                            />
                            <span className="shrink-0 pb-0.5 text-sm text-muted">
                              or
                            </span>
                            <div
                              className="h-px min-w-8 flex-1 bg-hairline"
                              aria-hidden="true"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="text-accent/80 hidden items-center justify-center gap-2 text-center text-2xl font-medium group-data-[dragging]:flex">
                        Drop here
                      </div>
                      <button
                        data-slot="file-upload-trigger"
                        id="main-upload-trigger"
                        className="button button--lg button--primary not-prose min-w-max gap-2 tracking-normal transition-all duration-75 ease-in-out rounded-full active:scale-[0.97] data-pressed:scale-[0.97] [--button-bg-hover:color-mix(in_srgb,var(--accent)_90%,black)] [--button-bg-pressed:color-mix(in_srgb,var(--accent)_82%,black)] flex group-data-[dragging]:hidden max-xxs:px-4 h-12 min-h-12 w-full px-7 text-sm font-medium sm:w-auto"
                        type="button"
                        tabIndex={0}
                        aria-controls="document-input"
                        ref={trigger}
                      >
                        <UploadLabel />
                      </button>
                      <div className="flex flex-col items-center gap-1">
                        <p className="text-2sm text-muted">Size up to 100 MB</p>
                      </div>
                    </div>
                  </div>
                </div>
                <input
                  type="file"
                  id="document-input"
                  aria-labelledby="upload-label"
                  aria-describedby="upload-area"
                  tabIndex={-1}
                  accept="application/pdf,.pdf,image/png,image/jpeg,.png,.jpg,.jpeg"
                  className="sr-only"
                  ref={input}
                  onChange={selectFile}
                />
                <span id="upload-label" className="sr-only">
                  File upload
                </span>
              </div>
            </div>
            <div className="grid grid-cols-3 items-start gap-x-3 text-center xs:flex xs:items-baseline xs:justify-center xs:gap-x-6 sm:gap-x-12">
              {stats.map(({ value, label, dir }) => (
                <div
                  key={label}
                  className="xs:flex-row xs:items-baseline xs:gap-1.5 flex min-w-0 flex-col items-center gap-1"
                >
                  <bdi
                    dir={dir}
                    className="text-foreground xs:text-xl text-lg leading-none font-medium tracking-tight whitespace-nowrap tabular-nums"
                  >
                    {value}
                  </bdi>
                  <span className="text-muted xs:text-sm xs:text-start text-xs leading-tight">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div hidden={!showSticky}>
            <div className="animate-zd-nav-up border-hairline fixed inset-x-0 bottom-0 z-40 flex items-center justify-center border-t bg-white px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:hidden">
              <div className="flex w-full max-w-[420px] items-center justify-center gap-2">
                <button
                  data-slot="button"
                  className="button button--lg button--primary not-prose gap-2 tracking-normal transition-all duration-75 ease-in-out rounded-full active:scale-[0.97] data-pressed:scale-[0.97] [--button-bg-hover:color-mix(in_srgb,var(--accent)_90%,black)] [--button-bg-pressed:color-mix(in_srgb,var(--accent)_82%,black)] max-xxs:px-4 h-12 min-h-12 px-7 text-sm font-medium min-w-[240px]"
                  type="button"
                  tabIndex={0}
                  onClick={browse}
                >
                  <UploadLabel />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      {overlay}
    </div>
  );
}

function UploadLabel() {
  return (
    <>
      <Upload
        className="m-0 shrink-0 text-current size-5 min-w-5"
        aria-hidden="true"
      />
      <span className="xxs:block hidden truncate">Upload from your device</span>
      <span className="xxs:hidden block truncate">Upload your file</span>
    </>
  );
}
