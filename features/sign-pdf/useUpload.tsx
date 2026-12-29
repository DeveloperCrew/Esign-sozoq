"use client";
import dynamic from "next/dynamic";
import {
  useEffect,
  useRef,
  useState,
  type DragEvent,
  type KeyboardEvent,
  type ChangeEvent,
} from "react";
const Editor = dynamic(() => import("@/features/editor/Editor"), {
  ssr: false,
  loading: () => (
    <div className="upload-notice" role="status">
      Opening document…
    </div>
  ),
});
export function openPicker() {
  document.getElementById("document-input")?.click();
}
export function useUpload() {
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [file, setFile] = useState<File>();
  const [error, setError] = useState("");
  const [showSticky, setSticky] = useState(false);
  const [drag, setDrag] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setSticky(!entry.isIntersecting),
      { rootMargin: "-60px 0px 0px" },
    );
    observer.observe(trigger.current!);
    return () => observer.disconnect();
  }, []);
  function choose(selected?: File) {
    if (!selected) return;
    if (selected.size > 100 * 1024 * 1024) {
      setError("Choose a file up to 100 MB.");
      return;
    }
    if (!/\.(pdf|png|jpe?g)$/i.test(selected.name)) {
      setError("Choose a PDF, JPEG or PNG file.");
      return;
    }
    setError("");
    setFile(selected);
  }
  function selectFile(e: ChangeEvent<HTMLInputElement>) {
    choose(e.target.files?.[0]);
    e.target.value = "";
  }
  const browse = () => input.current?.click();
  const dropzone = {
    "data-dragging": drag || undefined,
    onClick: browse,
    onKeyDown: (e: KeyboardEvent) => {
      if (
        e.target === e.currentTarget &&
        (e.key === "Enter" || e.key === " ")
      ) {
        e.preventDefault();
        browse();
      }
    },
    onDragOver: (e: DragEvent) => {
      e.preventDefault();
      setDrag(true);
    },
    onDragLeave: (e: DragEvent) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null))
        setDrag(false);
    },
    onDrop: (e: DragEvent) => {
      e.preventDefault();
      setDrag(false);
      choose(e.dataTransfer.files[0]);
    },
  };
  const overlay = file ? (
    <Editor file={file} close={() => setFile(undefined)} />
  ) : error ? (
    <div className="upload-notice" role="alert">
      {error}
      <button onClick={() => setError("")} aria-label="Dismiss">
        ×
      </button>
    </div>
  ) : null;
  return { dropzone, selectFile, browse, input, trigger, showSticky, overlay };
}
