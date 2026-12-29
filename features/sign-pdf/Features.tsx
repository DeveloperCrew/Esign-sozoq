import {
  Globe,
  MousePointerClick,
  Share2,
  ShieldCheck,
  Signature,
  TextCursorInput,
} from "lucide-react";
export function Features() {
  return (
    <div className="cv-auto">
      <section className="lg:py-24 py-20 md:py-24">
        <div className="mx-auto w-full max-w-[clamp(1148px,83.333%_-_57.33px,1223px)] px-4 sm:px-6">
          <h2 className="text-foreground text-h2-sm md:text-4xl lg:text-h2 mx-auto text-center leading-[1.15] font-medium tracking-tight pb-3">
            Sign documents without printing them
          </h2>
          <p className="text-muted mx-auto pb-10 text-center text-base max-w-[640px]">
            Add your signature straight onto the PDF and send it back - skip the
            print, sign, scan routine.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 md:grid-cols-3">
            <div className="border-hairline rounded-2xl border bg-white p-6">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="text-muted shrink-0 [&>svg]:size-5 [&>svg]:[stroke-width:1.5]"
                >
                  <Signature aria-hidden="true" />
                </span>
                <h3 className="text-foreground text-[17px] leading-snug font-medium tracking-tight">
                  Draw, type, or upload
                </h3>
              </div>
              <p className="text-muted mt-2.5 text-sm leading-relaxed">
                Create your signature the way that suits you: draw it with a
                mouse or finger, type your name, or upload an image.
              </p>
            </div>
            <div className="border-hairline rounded-2xl border bg-white p-6">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="text-muted shrink-0 [&>svg]:size-5 [&>svg]:[stroke-width:1.5]"
                >
                  <MousePointerClick aria-hidden="true" />
                </span>
                <h3 className="text-foreground text-[17px] leading-snug font-medium tracking-tight">
                  Put it where it belongs
                </h3>
              </div>
              <p className="text-muted mt-2.5 text-sm leading-relaxed">
                Drag the signature box onto the signature line and resize it
                until it sits right.
              </p>
            </div>
            <div className="border-hairline rounded-2xl border bg-white p-6">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="text-muted shrink-0 [&>svg]:size-5 [&>svg]:[stroke-width:1.5]"
                >
                  <TextCursorInput aria-hidden="true" />
                </span>
                <h3 className="text-foreground text-[17px] leading-snug font-medium tracking-tight">
                  Fill in dates and details
                </h3>
              </div>
              <p className="text-muted mt-2.5 text-sm leading-relaxed">
                Type names, dates, and other details straight onto the page
                before you sign.
              </p>
            </div>
            <div className="border-hairline rounded-2xl border bg-white p-6">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="text-muted shrink-0 [&>svg]:size-5 [&>svg]:[stroke-width:1.5]"
                >
                  <Globe aria-hidden="true" />
                </span>
                <h3 className="text-foreground text-[17px] leading-snug font-medium tracking-tight">
                  Works in your browser
                </h3>
              </div>
              <p className="text-muted mt-2.5 text-sm leading-relaxed">
                Nothing to install. Open your PDF from any device and sign it
                wherever you are.
              </p>
            </div>
            <div className="border-hairline rounded-2xl border bg-white p-6">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="text-muted shrink-0 [&>svg]:size-5 [&>svg]:[stroke-width:1.5]"
                >
                  <ShieldCheck aria-hidden="true" />
                </span>
                <h3 className="text-foreground text-[17px] leading-snug font-medium tracking-tight">
                  Secure file handling
                </h3>
              </div>
              <p className="text-muted mt-2.5 text-sm leading-relaxed">
                Your files are encrypted in transit and deleted after 30 days
                unless you sign in to save them.
              </p>
            </div>
            <div className="border-hairline rounded-2xl border bg-white p-6">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="text-muted shrink-0 [&>svg]:size-5 [&>svg]:[stroke-width:1.5]"
                >
                  <Share2 aria-hidden="true" />
                </span>
                <h3 className="text-foreground text-[17px] leading-snug font-medium tracking-tight">
                  Share the signed copy
                </h3>
              </div>
              <p className="text-muted mt-2.5 text-sm leading-relaxed">
                Skip the scanner - download the signed PDF, or send it by email
                or link as soon as you're done.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
