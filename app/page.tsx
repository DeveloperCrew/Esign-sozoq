import { Logo } from "@/components/ui/Logo";
import { Hero } from "@/features/sign-pdf/Hero";

export default function Home() {
  return (
    <>
      <header className="site-header">
        <Logo />
      </header>
      <main>
        <Hero />
      </main>
    </>
  );
}
