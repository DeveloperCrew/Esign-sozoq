"use client";
import { useState } from "react";
import {
  ArrowRight,
  Download,
  FilePenLine,
  Printer,
  Share2,
  X,
} from "lucide-react";
import { useModal } from "@/components/ui/useModal";
import { Signature, type InsertTool } from "./Signature";
import { DocumentView } from "./DocumentView";
import { EditorToolbar } from "./EditorToolbar";
import { useDocument } from "./useDocument";
import { useAnnotations } from "./useAnnotations";
import { useExport } from "./useExport";
import "./editor-theme.css";
import "./editor.css";

const outputActions = [
  { label: "Download", Icon: Download },
  { label: "Share", Icon: Share2 },
  { label: "Print", Icon: Printer },
] as const;

export default function Editor({
  file,
  close,
}: {
  file: File;
  close: () => void;
}) {
  const dialog = useModal();
  const { source, error } = useDocument(file);
  const [page, setPage] = useState(1);
  const [ratio, setRatio] = useState(0);
  const [railOpen, setRail] = useState(() => window.innerWidth > 1024);
  const [tool, setTool] = useState<InsertTool>();
  const [panel, setPanel] = useState<"done" | "close">();

  const annotations = useAnnotations(page, ratio);
  const { marks, current, undo, redo, remove, update, insert, stamp } =
    annotations;
  const { name, setName, valid, saving, disabled, notice, output } = useExport(
    file.name,
    source,
    marks,
    dialog,
  );

  function collapseMobileRail() {
    if (window.innerWidth <= 768) setRail(false);
  }
  function requestClose() {
    if (marks.length) setPanel("close");
    else close();
  }

  const filename = (
    <label className="file-name">
      <input
        aria-label="File name"
        aria-invalid={!valid}
        placeholder="File name"
        value={name}
        maxLength={160}
        onChange={(e) => setName(e.target.value)}
      />
      <FilePenLine size={16} />
    </label>
  );

  const actions = outputActions.map(({ label, Icon }) => (
    <button
      type="button"
      key={label}
      title={label}
      aria-label={label}
      disabled={disabled}
      onClick={() => {
        setPanel(undefined);
        void output(label);
      }}
    >
      <Icon />
      <span>{label}</span>
    </button>
  ));
  return (
    <dialog
      ref={dialog}
      className="editor"
      aria-label="Sign PDF"
      onCancel={(e) => {
        e.preventDefault();
        if (tool) setTool(undefined);
        else if (panel) setPanel(undefined);
        else requestClose();
      }}
      onKeyDown={(e) => {
        if (tool || panel || e.target instanceof HTMLInputElement) return;
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
          e.preventDefault();
          if (e.shiftKey) redo();
          else undo();
        }
        if (!current || !ratio) return;
        if (e.key === "Delete" || e.key === "Backspace") {
          e.preventDefault();
          remove();
        }
        if (e.key.startsWith("Arrow")) {
          e.preventDefault();
          const d = e.shiftKey ? 0.02 : 0.004;
          update(
            current,
            current.x +
              (e.key === "ArrowLeft" ? -d : e.key === "ArrowRight" ? d : 0),
            current.y +
              (e.key === "ArrowUp" ? -d : e.key === "ArrowDown" ? d : 0),
            current.width,
            false,
          );
        }
      }}
    >
      <div className="editor-body" inert={!!tool || !!panel}>
        <EditorToolbar
          history={annotations}
          ready={!!ratio}
          railOpen={railOpen}
          toggleRail={() => setRail(!railOpen)}
          requestClose={requestClose}
          onTool={(label) => {
            collapseMobileRail();
            if (label === "Check" || label === "Highlight") stamp(label);
            else setTool(label);
          }}
        >
          {filename}
          <div className="quick-actions">{actions}</div>
          <button
            className="primary"
            disabled={disabled}
            onClick={() => setPanel("done")}
          >
            {saving ? "Saving…" : "Done"}
            <ArrowRight />
          </button>
        </EditorToolbar>
        <DocumentView
          source={source}
          error={error}
          page={page}
          setPage={setPage}
          ratio={ratio}
          setRatio={setRatio}
          railOpen={railOpen}
          collapseMobileRail={collapseMobileRail}
          annotations={annotations}
          close={close}
        />
      </div>
      {notice && (
        <p className="editor-notice" role="status">
          {notice}
        </p>
      )}
      {tool && (
        <Signature
          tool={tool}
          cancel={() => setTool(undefined)}
          save={(image, aspect) => {
            insert(
              image,
              aspect,
              tool === "Text" || tool === "Date"
                ? Math.min(0.8, aspect * 0.024)
                : 0.28,
            );
            setTool(undefined);
          }}
        />
      )}
      {panel && (
        <div
          className="signature-shade"
          onPointerDown={(e) => {
            if (e.target === e.currentTarget) setPanel(undefined);
          }}
        >
          <section
            className="signature-box output-box"
            role="dialog"
            aria-modal="true"
            aria-label={
              panel === "done" ? "Download document" : "Close document"
            }
          >
            <header>
              <h2>
                {panel === "done"
                  ? "Your document is ready"
                  : "Close document?"}
              </h2>
              <button onClick={() => setPanel(undefined)} aria-label="Close">
                <X size={19} />
              </button>
            </header>
            {panel === "done" ? (
              <div className="output-actions">
                {filename}
                {!valid && <p role="alert">Enter a valid file name.</p>}
                {actions}
              </div>
            ) : (
              <>
                <p>
                  Closing will discard your edits. Download a copy first to keep
                  your changes.
                </p>
                <footer>
                  <button onClick={close}>Discard edits</button>
                  <button className="primary" onClick={() => setPanel("done")}>
                    Download
                  </button>
                </footer>
              </>
            )}
          </section>
        </div>
      )}
    </dialog>
  );
}
