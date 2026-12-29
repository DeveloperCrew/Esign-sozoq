"use client";
import { Logo } from "@/components/ui/Logo";
import { navigation } from "./navigation";
import { Menu, useMenu } from "./Menu";
export function Header() {
  const { active, setActive, mobile, setMobile, header, center } = useMenu();
  return (
    <header role="banner" className="sticky inset-x-0 top-0 z-50" ref={header}>
      <div
        data-slot="navbar"
        style={{ "--navbar-height": "60px" } as React.CSSProperties}
        className="z-40 flex h-(--navbar-height) w-full items-center justify-center bg-white sticky inset-x-0 top-0"
      >
        <nav className="flex h-full flex-row flex-nowrap items-center gap-4 w-full justify-center max-w-[clamp(1148px,83.333%_-_57.33px,1223px)] px-4 sm:px-6">
          <div
            data-slot="navbar-brand"
            className="flex grow basis-0 items-center whitespace-nowrap"
          >
            <a
              className="inline-flex cursor-pointer outline-none"
              aria-label="Zendocs Logo"
              href="/home"
            >
              <Logo />
            </a>
          </div>
          <div
            data-slot="navbar-content"
            className="hidden h-auto flex-row flex-nowrap items-center justify-center gap-2 sm:flex lg:gap-4"
          >
            {navigation.map((menu, index) => (
              <button
                key={menu.title}
                className="button button--md button--ghost not-prose tracking-normal transition-all duration-75 ease-in-out active:scale-[0.97] data-pressed:scale-[0.97] pointer-coarse:min-h-11 hover:text-ink [--button-bg-hover:var(--color-hover-row)] [--button-bg-pressed:var(--color-selected-fill)] h-auto min-w-0 gap-1 rounded-lg px-2.5 py-1.5 text-nav-item font-medium tracking-nav data-hovered:bg-hover-nav aria-expanded:bg-hover-nav aria-expanded:backdrop-blur-xl text-muted data-hovered:text-foreground aria-expanded:text-foreground"
                type="button"
                aria-haspopup="true"
                aria-expanded={index === active}
                onClick={(e) =>
                  setActive(index === active ? -1 : index, e.currentTarget)
                }
              >
                {menu.title}
              </button>
            ))}
          </div>
          <div
            data-slot="navbar-content"
            className="flex h-full flex-row flex-nowrap items-center grow basis-0 justify-end gap-2"
          >
            <a
              className="button button--md button--outline not-prose min-w-max gap-2 font-medium tracking-normal transition-all duration-75 ease-in-out rounded-full active:scale-[0.97] data-pressed:scale-[0.97] px-5 pointer-coarse:min-h-11 [--button-bg:#ffffff] [--button-bg-hover:#f7f7f7] [--button-bg-pressed:#f2f2f2] [--button-fg:var(--foreground)] hover:border-hairline-strong border-hairline data-hovered:border-hairline-strong data-hovered:bg-hover-row border text-nav-item tracking-nav text-muted data-hovered:text-foreground aria-expanded:text-foreground hidden h-9 sm:flex"
              href="#offline-login"
            >
              Login
            </a>
          </div>
          <button
            type="button"
            data-slot="navbar-menu-toggle"
            aria-label={
              mobile ? "close navigation menu" : "open navigation menu"
            }
            className="flex h-full w-6 cursor-pointer flex-col justify-center gap-1.5 text-foreground min-w-11 items-end sm:hidden"
            onClick={() => setMobile(!mobile)}
            aria-expanded={mobile}
          >
            <span
              aria-hidden="true"
              className="h-px w-6 bg-current transition-transform duration-150"
            />
            <span
              aria-hidden="true"
              className="h-px w-6 bg-current transition-transform duration-150"
            />
          </button>
        </nav>
      </div>
      <Menu
        center={center}
        active={active}
        mobile={mobile}
        close={() => {
          setMobile(false);
          setActive(-1);
        }}
      />
    </header>
  );
}
