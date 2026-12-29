"use client";
import { useState, useEffect, useRef } from "react";
import { navigation } from "./navigation";

export function useMenu() {
  const header = useRef<HTMLElement>(null);
  const [active, update] = useState(-1);
  const [center, setCenter] = useState(0);
  const [mobile, setMobile] = useState(false);
  function setActive(i: number, trigger?: HTMLElement) {
    update(i);
    if (trigger) {
      const rect = trigger.getBoundingClientRect();
      setCenter(rect.left + rect.width / 2);
    }
  }
  useEffect(() => {
    function close() {
      setActive(-1);
      setMobile(false);
    }
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) close();
    }
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", key);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", key);
      window.removeEventListener("resize", close);
    };
  }, []);
  return { active, setActive, mobile, setMobile, header, center };
}

export function Menu({
  center,
  active,
  mobile,
  close,
}: {
  center: number;
  active: number;
  mobile: boolean;
  close: () => void;
}) {
  function list(items: (typeof navigation)[number]["items"]) {
    return (
      <div className="menu-links">
        {items.map((item) => (
          <a key={item.href} href={item.href} onClick={close}>
            {item.label}
          </a>
        ))}
      </div>
    );
  }
  function items({ title, items }: (typeof navigation)[number]) {
    if (title !== "Convert") return list(items);
    return (
      <div className="conversion-groups">
        <div>
          <p>Convert from PDF</p>
          {list(items.slice(0, 5))}
        </div>
        <div>
          <p>Convert to PDF</p>
          {list(items.slice(5))}
        </div>
      </div>
    );
  }
  if (mobile)
    return (
      <nav className="mobile-menu">
        {navigation.map((menu) => (
          <details key={menu.title}>
            <summary>{menu.title}</summary>
            {items(menu)}
          </details>
        ))}
        <a href="#offline-login">Login</a>
      </nav>
    );
  if (active < 0) return null;
  return (
    <nav
      className="desktop-menu"
      aria-label={navigation[active].title}
      style={{
        left:
          "clamp(var(--menu-edge, 140px), " +
          center +
          "px, calc(100% - var(--menu-edge, 140px)))",
      }}
    >
      {items(navigation[active])}
    </nav>
  );
}
