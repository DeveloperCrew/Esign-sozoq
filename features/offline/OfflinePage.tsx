"use client";
import { memo, useRef, useState, useEffect } from "react";
import { Dialog } from "./Dialog";
import { LocalWorkspace, type WorkspaceInput } from "./LocalWorkspace";
import { bindPage } from "./bindPage";
import type { CatalogItem } from "./catalog";

type Props = {
  route: string;
  title: string;
  tool: string | null;
  markup: string | null;
  catalog: CatalogItem[];
};
const CapturedContent = memo(function CapturedContent({
  html,
}: {
  html: string;
}) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
});

export function OfflinePage({ route, title, tool, markup, catalog }: Props) {
  const root = useRef<HTMLElement>(null);
  const [workspace, setWorkspace] = useState<WorkspaceInput>();
  const [message, setMessage] = useState("");
  const [headings, setHeadings] = useState<HTMLElement[]>();
  useEffect(() => {
    if (!markup || !root.current) return;
    return bindPage(root.current, tool, catalog, {
      setWorkspace,
      setMessage,
      setHeadings,
    });
  }, [route, catalog, markup, tool]);
  return (
    <>
      <main className="flex-1 offline-page" ref={root}>
        {markup ? (
          <CapturedContent html={markup} />
        ) : (
          <section className="local-detail">
            <p>{tool ? "Forms and templates" : "Account"}</p>
            <h1>{title}</h1>
            <p>
              {tool
                ? "The catalog includes this entry without its original detail page. Use the local workspace to prepare your own document."
                : "This account service is unavailable offline."}
            </p>
            {tool && (
              <button
                className="local-action"
                onClick={() =>
                  setWorkspace({ route: tool, files: [], text: "" })
                }
              >
                Open local workspace
              </button>
            )}
            <a
              href={
                tool
                  ? route.endsWith("agreement-wizard")
                    ? "/agreements"
                    : "/forms"
                  : "/help"
              }
            >
              {tool ? "Back to catalog" : "Visit Help Center"}
            </a>
          </section>
        )}
      </main>
      {workspace && (
        <LocalWorkspace
          close={() => setWorkspace(undefined)}
          input={workspace}
          title={title}
        />
      )}
      {message && (
        <Dialog title="Offline copy" close={() => setMessage("")}>
          <div className="local-message">{message}</div>
        </Dialog>
      )}
      {headings && (
        <Dialog title="Jump to section" close={() => setHeadings(undefined)}>
          <div className="local-headings">
            {headings.map((heading, i) => (
              <button
                key={i}
                onClick={() => {
                  setHeadings(undefined);
                  heading.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {heading.textContent}
              </button>
            ))}
          </div>
        </Dialog>
      )}
    </>
  );
}
