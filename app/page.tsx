import { Logo } from "@/components/ui/Logo";
import { Hero } from "@/features/sign-pdf/Hero";
import { BRAND_NAME } from "@/lib/brand";

export default function Home() {
  return (
    <>
      <header className="site-header" aria-label={BRAND_NAME}>
        <div className="container">
          <Logo />
        </div>
      </header>
      <main>
        <Hero />
      </main>
    </>
  );
}
