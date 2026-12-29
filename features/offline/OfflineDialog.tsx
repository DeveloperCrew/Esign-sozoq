"use client";
import { useEffect, useState } from "react";
import { Dialog } from "./Dialog";

const messages = {
  "#offline-login": [
    "Sign in to Zendocs",
    "This offline copy has no account service. You can use the local tools without signing in.",
  ],
  "#offline-language": [
    "Language",
    "Only the English pages are available in this copy.",
  ],
  "#offline-external": [
    "External link",
    "This destination is outside the offline copy. You’re still on the local site.",
  ],
};
export function OfflineDialog() {
  const [message, setMessage] = useState<string[]>();
  useEffect(() => {
    function handle(e: MouseEvent) {
      const href = (e.target as Element)?.closest("a")?.getAttribute("href");
      if (href && Object.hasOwn(messages, href)) {
        e.preventDefault();
        setMessage(messages[href as keyof typeof messages]);
      }
    }
    document.addEventListener("click", handle);
    return () => document.removeEventListener("click", handle);
  }, []);
  if (!message) return null;
  return (
    <Dialog title={message[0]} close={() => setMessage(undefined)}>
      <div className="local-message">
        <p>{message[1]}</p>
        <button className="local-action" onClick={() => setMessage(undefined)}>
          Got it
        </button>
      </div>
    </Dialog>
  );
}
