import type { icons } from "./icons";

export type ToolLink = {
  label: string;
  href: string;
  icon: keyof typeof icons;
  color: string;
};

type ToolGroup = { heading: string; tools: ToolLink[] };

export const popularTools: ToolLink[] = [
  {
    label: "PDF to Word",
    href: "/pdf-to-word",
    icon: "file-text",
    color: "text-tool-green",
  },
  {
    label: "Scan to Text",
    href: "/ocr",
    icon: "scan-text",
    color: "text-tool-violet",
  },
  {
    label: "Edit PDF",
    href: "/edit-pdf",
    icon: "square-pen",
    color: "text-tool-amber",
  },
  {
    label: "Word to PDF",
    href: "/word-to-pdf",
    icon: "file-text",
    color: "text-tool-pink",
  },
  {
    label: "Transcribe Audio & Video",
    href: "/transcribe-audio",
    icon: "audio-lines",
    color: "text-tool-indigo",
  },
  {
    label: "Compress PDF",
    href: "/compress-pdf",
    icon: "minimize2",
    color: "text-tool-orange",
  },
  {
    label: "Sign PDF",
    href: "/sign-pdf",
    icon: "signature",
    color: "text-tool-pink",
  },
  {
    label: "AI Humanizer",
    href: "/ai-humanizer",
    icon: "sparkles",
    color: "text-tool-violet",
  },
];

export const toolColumns: ToolGroup[][] = [
  [
    {
      heading: "Convert from PDF",
      tools: [
        {
          label: "PDF to Image",
          href: "/pdf-to-image",
          icon: "image",
          color: "text-tool-pink",
        },
        {
          label: "PDF to Excel",
          href: "/pdf-to-excel",
          icon: "file-spreadsheet",
          color: "text-tool-pink",
        },
        {
          label: "PDF to PPTX",
          href: "/pdf-to-pptx",
          icon: "monitor",
          color: "text-tool-pink",
        },
        {
          label: "PDF to Markdown",
          href: "/pdf-to-markdown",
          icon: "file-code2",
          color: "text-tool-pink",
        },
      ],
    },
    {
      heading: "Compress",
      tools: [
        {
          label: "Compress PDF",
          href: "/compress-pdf",
          icon: "minimize2",
          color: "text-tool-orange",
        },
        {
          label: "Compress Image",
          href: "/compress-image",
          icon: "image",
          color: "text-tool-orange",
        },
      ],
    },
  ],
  [
    {
      heading: "Convert to PDF",
      tools: [
        {
          label: "Image to PDF",
          href: "/image-to-pdf",
          icon: "image",
          color: "text-tool-teal",
        },
        {
          label: "Excel to PDF",
          href: "/excel-to-pdf",
          icon: "file-spreadsheet",
          color: "text-tool-teal",
        },
        {
          label: "PPTX to PDF",
          href: "/pptx-to-pdf",
          icon: "monitor",
          color: "text-tool-teal",
        },
        {
          label: "Markdown to PDF",
          href: "/markdown-to-pdf",
          icon: "file-code2",
          color: "text-tool-teal",
        },
        {
          label: "HEIC to JPEG",
          href: "/heic-to-jpeg",
          icon: "image",
          color: "text-tool-teal",
        },
        {
          label: "HEIC to PNG",
          href: "/heic-to-png",
          icon: "image",
          color: "text-tool-teal",
        },
      ],
    },
    {
      heading: "OCR",
      tools: [
        {
          label: "OCR to Text",
          href: "/ocr",
          icon: "scan-text",
          color: "text-tool-indigo",
        },
      ],
    },
  ],
  [
    {
      heading: "Edit",
      tools: [
        {
          label: "Add Text",
          href: "/add-text",
          icon: "type",
          color: "text-tool-amber",
        },
        {
          label: "Merge PDF",
          href: "/merge-pdf",
          icon: "merge",
          color: "text-tool-amber",
        },
        {
          label: "PDF Filler",
          href: "/fill-pdf",
          icon: "rectangle-ellipsis",
          color: "text-tool-amber",
        },
        {
          label: "Highlight",
          href: "/highlight-text",
          icon: "highlighter",
          color: "text-tool-amber",
        },
        {
          label: "Add Comments",
          href: "/add-comments",
          icon: "message-square-text",
          color: "text-tool-amber",
        },
        {
          label: "Protect PDF",
          href: "/protect-pdf",
          icon: "lock",
          color: "text-tool-amber",
        },
        {
          label: "Watermark PDF",
          href: "/watermark-pdf",
          icon: "stamp",
          color: "text-tool-amber",
        },
        {
          label: "Add page numbers",
          href: "/add-page-numbers",
          icon: "list-ordered",
          color: "text-tool-amber",
        },
        {
          label: "Unlock PDF",
          href: "/unlock-pdf",
          icon: "lock-open",
          color: "text-tool-amber",
        },
      ],
    },
  ],
  [
    {
      heading: "Change Layout",
      tools: [
        {
          label: "Delete PDF pages",
          href: "/delete-pages",
          icon: "trash2",
          color: "text-tool-green",
        },
        {
          label: "Rotate PDF Pages",
          href: "/rotate-pdf",
          icon: "rotate-cw",
          color: "text-tool-green",
        },
        {
          label: "Reorder PDF Pages",
          href: "/reorder-pdf",
          icon: "arrow-up-down",
          color: "text-tool-green",
        },
        {
          label: "Insert PDF Pages",
          href: "/insert-pdf",
          icon: "file-plus",
          color: "text-tool-green",
        },
      ],
    },
    {
      heading: "AI Features",
      tools: [
        {
          label: "Transcribe Audio & Video",
          href: "/transcribe-audio",
          icon: "audio-lines",
          color: "text-tool-violet",
        },
        {
          label: "AI Humanizer",
          href: "/ai-humanizer",
          icon: "sparkles",
          color: "text-tool-violet",
        },
        {
          label: "AI Detector",
          href: "/ai-detector",
          icon: "scan-search",
          color: "text-tool-violet",
        },
        {
          label: "Plagiarism Checker",
          href: "/plagiarism-checker",
          icon: "file-search",
          color: "text-tool-violet",
        },
        {
          label: "Translate PDF",
          href: "/translate-pdf",
          icon: "languages",
          color: "text-tool-violet",
        },
        {
          label: "Chat with PDF",
          href: "/chat-pdf",
          icon: "message-square-text",
          color: "text-tool-violet",
        },
      ],
    },
  ],
];
