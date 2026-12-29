import type { ReactNode } from "react";
import { X } from "lucide-react";
import { useModal } from "@/components/ui/useModal";

export function Dialog({
  title,
  close,
  wide,
  children,
}: {
  title: string;
  close: () => void;
  wide?: boolean;
  children: ReactNode;
}) {
  const modal = useModal();
  return (
    <dialog
      ref={modal}
      className={"local-dialog" + (wide ? " wide" : "")}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="local-dialog-body">
        <header>
          <h2>{title}</h2>
          <button type="button" onClick={close} aria-label="Close">
            <X size={19} />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
