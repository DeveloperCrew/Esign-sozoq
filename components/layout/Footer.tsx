import { Logo } from "@/components/ui/Logo";
import { LanguageSelector } from "./LanguageSelector";
export function Footer() {
  return (
    <footer className="bg-white py-0 lg:py-0 max-sm:pb-30">
      <div className="mx-auto w-full max-w-[clamp(1148px,83.333%_-_57.33px,1223px)] px-4 sm:px-6 flex flex-col">
        <div className="flex flex-col gap-8 py-10 lg:flex-row lg:items-start lg:justify-between lg:gap-12 lg:pt-16 lg:pb-14">
          <div className="flex max-w-md flex-col gap-4">
            <a aria-label="Zendocs Logo" className="inline-flex" href="/home">
              <Logo footer />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:gap-16 lg:gap-24">
            <div className="flex min-w-0 flex-col">
              <h4 className="text-tertiary mb-4.5 text-sm font-normal">
                Customer Support
              </h4>
              <div className="space-y-3.5">
                <a
                  className="text-foreground text-sm block hyphens-auto break-words underline-offset-4 hover:underline"
                  href="/unsubscribe"
                >
                  How to Cancel
                </a>
                <a
                  className="text-foreground text-sm block hyphens-auto break-words underline-offset-4 hover:underline"
                  href="/help"
                >
                  Help Center
                </a>
                <a
                  className="text-foreground text-sm block hyphens-auto break-words underline-offset-4 hover:underline"
                  href="/help/contact-zendocs-support"
                >
                  24/7 Support
                </a>
              </div>
            </div>
            <div className="flex min-w-0 flex-col">
              <h4 className="text-tertiary mb-4.5 text-sm font-normal">
                Legal
              </h4>
              <div className="space-y-3.5">
                <a
                  className="text-foreground text-sm block hyphens-auto break-words underline-offset-4 hover:underline"
                  href="/terms-conditions"
                >
                  Terms & Conditions
                </a>
                <a
                  className="text-foreground text-sm block hyphens-auto break-words underline-offset-4 hover:underline"
                  href="/privacy-policy"
                >
                  Privacy Policy
                </a>
                <a
                  className="text-foreground text-sm block hyphens-auto break-words underline-offset-4 hover:underline"
                  href="/cookies"
                >
                  Cookie Policy
                </a>
                <a
                  className="text-foreground text-sm block hyphens-auto break-words underline-offset-4 hover:underline"
                  href="/terms-conditions#refund-policy"
                >
                  Refund Policy
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-divider flex flex-col items-start gap-3 border-t pt-5.5 pb-6.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p className="text-2sm text-muted">
            © 2026 Zendocs America Inc. All rights reserved.
          </p>
          <LanguageSelector />
        </div>
      </div>
    </footer>
  );
}
