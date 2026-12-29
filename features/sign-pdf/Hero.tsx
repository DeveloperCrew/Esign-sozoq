"use client";

import { Upload } from "lucide-react";
import { useUpload } from "./useUpload";

const stats = [
  { value: "1.1M", label: "documents signed", dir: "auto" },
  { value: "22M", label: "files processed", dir: "auto" },
  { value: "40+", label: "countries", dir: "ltr" },
];

export function Hero() {
  const { input, selectFile, dropzone, overlay } = useUpload();

  return (
    <section className="container upload" id="file-upload">
      <div>
        <h1>Sign PDF Documents Securely in Seconds</h1>
        <p>Add your signature to a PDF.</p>
      </div>

      <button
        type="button"
        id="upload-area"
        className="file-dropzone"
        aria-label="Upload from your device"
        aria-controls="document-input"
        aria-describedby="upload-limit"
        {...dropzone}
      >
        <span className="upload-hint">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            className="document-icon"
            aria-hidden="true"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M13.5 3H8C6.34 3 5 4.34 5 6v12c0 1.66 1.34 3 3 3h4m1.5-18L19 8.625M13.5 3v4.625a1 1 0 0 0 1 1H19m0 0v3.2"
            />
            <path
              stroke="#3A74D4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M16.48 21v-6m0 0 3.48 3.5M16.48 15 13 18.5"
            />
          </svg>
          <span className="mobile-hint">Tap here to upload file</span>
          <span className="desktop-hint">
            Drop file here to upload
            <span className="divider">or</span>
          </span>
        </span>
        <span className="drop-hint">Drop here</span>
        <span className="upload-action" id="main-upload-trigger">
          <Upload size={20} aria-hidden="true" />
          <span>Upload from your device</span>
          <span>Upload your file</span>
        </span>
        <span id="upload-limit">Size up to 100 MB</span>
      </button>
      <input
        id="document-input"
        type="file"
        accept="application/pdf,.pdf,image/png,image/jpeg,.png,.jpg,.jpeg"
        hidden
        ref={input}
        onChange={selectFile}
      />

      <div className="stats">
        {stats.map(({ value, label, dir }) => (
          <div key={label}>
            <bdi dir={dir}>{value}</bdi>
            <span>{label}</span>
          </div>
        ))}
      </div>
      {overlay}
    </section>
  );
}
