import { useEffect, useRef, useState } from "react";
import { Dialog } from "./Dialog";

export type WorkspaceInput = { route: string; files: File[]; text: string };
export function LocalWorkspace({
  input,
  close,
  title,
}: {
  input: WorkspaceInput;
  close: () => void;
  title: string;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [status, setStatus] = useState("Opening local tool…");
  useEffect(() => {
    function ready(e: MessageEvent) {
      if (
        e.source !== frame.current?.contentWindow ||
        e.data?.type !== "zendocs-qa-ready"
      )
        return;
      setStatus(e.data.error || "");
    }
    window.addEventListener("message", ready);
    const timer = setTimeout(
      () =>
        setStatus((s) =>
          s === "Opening local tool…"
            ? "This tool could not start. Please reopen it in a recent browser."
            : s,
        ),
      25000,
    );
    return () => {
      window.removeEventListener("message", ready);
      clearTimeout(timer);
    };
  }, []);
  return (
    <Dialog title={title.split(" | ")[0]} close={close} wide>
      <div className="local-engine">
        <p>
          Offline workspace · Files stay on your device. Some AI tools offer
          local previews only.
        </p>
        {status && <div role="status">{status}</div>}
        <iframe
          ref={frame}
          src="/offline-tools.html"
          sandbox="allow-scripts allow-downloads"
          title="Offline document tools"
          onLoad={(e) =>
            e.currentTarget.contentWindow?.postMessage(
              { type: "zendocs-qa-init", ...input },
              "*",
            )
          }
        />
      </div>
    </Dialog>
  );
}
