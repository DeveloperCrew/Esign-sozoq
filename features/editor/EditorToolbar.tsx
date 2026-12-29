import type { ReactNode } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  Highlighter,
  Image as ImageIcon,
  PanelLeft,
  Redo2,
  Signature as SignIcon,
  Type,
  Undo2,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import type { InsertTool } from "./Signature";
import type { Annotations } from "./useAnnotations";

const insertTools = [
  { label: "Sign", Icon: SignIcon },
  { label: "Text", Icon: Type },
  { label: "Date", Icon: CalendarDays },
  { label: "Image", Icon: ImageIcon },
  { label: "Check", Icon: Check },
  { label: "Highlight", Icon: Highlighter },
] as const;

type Props = {
  history: Pick<Annotations, "canUndo" | "canRedo" | "undo" | "redo">;
  ready: boolean;
  railOpen: boolean;
  toggleRail: () => void;
  onTool: (tool: InsertTool | "Check" | "Highlight") => void;
  requestClose: () => void;
  children: ReactNode;
};

export function EditorToolbar({
  history,
  ready,
  railOpen,
  toggleRail,
  onTool,
  requestClose,
  children,
}: Props) {
  const { canUndo, canRedo, undo, redo } = history;
  const historyControls = (
    <>
      <button aria-label="Undo" title="Undo" disabled={!canUndo} onClick={undo}>
        <Undo2 />
      </button>
      <button aria-label="Redo" title="Redo" disabled={!canRedo} onClick={redo}>
        <Redo2 />
      </button>
    </>
  );

  return (
    <>
      <header className="editor-header">
        <button
          onClick={requestClose}
          className="editor-logo"
          aria-label="Back to Zendocs"
        >
          <Logo />
        </button>
        <div className="mobile-history">
          <button aria-label="Back" onClick={requestClose}>
            <ArrowLeft />
          </button>
          {historyControls}
        </div>

        <div className="editor-end">{children}</div>
      </header>
      <nav className="editor-ribbon" aria-label="Editing tools">
        <button
          title="Thumbnails"
          aria-label="Thumbnails"
          aria-pressed={railOpen}
          onClick={toggleRail}
        >
          <PanelLeft />
          <span className="mobile-label">Pages</span>
        </button>
        <div className="desktop-history">{historyControls}</div>

        {insertTools.map(({ label, Icon }) => (
          <button key={label} disabled={!ready} onClick={() => onTool(label)}>
            <Icon />
            {label}
          </button>
        ))}
      </nav>
    </>
  );
}
