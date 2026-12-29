import { Hero } from "./Hero";
import { Steps } from "./Steps";
import { Features } from "./Features";
import { Workspace } from "./Workspace";
import { Toolkit } from "./toolkit/Toolkit";
import { Press } from "./Press";
import { Reviews } from "./reviews/Reviews";
import { Trial } from "./Trial";
import { Faq } from "./Faq";

export function SignPdfPage() {
  return (
    <main className="flex-1 bg-background min-h-screen">
      <div className="bg-background">
        <Hero />
        <Steps />
        <Features />
        <Workspace />
        <Toolkit />
        <Press />
        <Reviews />
        <Trial />
        <Faq />
      </div>
    </main>
  );
}
