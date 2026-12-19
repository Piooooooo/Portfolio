"use client";

import { useState } from "react";
import { FiCheck, FiLink, FiLinkedin, FiTwitter } from "react-icons/fi";

export default function PostActions({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const currentUrl = () =>
    typeof window === "undefined" ? "" : window.location.href;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the address bar still has the URL.
    }
  };

  const share = (network: "x" | "linkedin") => {
    const url = encodeURIComponent(currentUrl());
    const text = encodeURIComponent(title);
    const target =
      network === "x"
        ? `https://twitter.com/intent/tweet?url=${url}&text=${text}`
        : `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
    window.open(target, "_blank", "noopener,noreferrer");
  };

  const cls =
    "inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-medium text-muted transition-colors hover:border-accent hover:text-accent";

  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" onClick={copy} className={cls}>
        {copied ? <FiCheck className="h-3.5 w-3.5" /> : <FiLink className="h-3.5 w-3.5" />}
        {copied ? "Copied" : "Copy link"}
      </button>
      <button type="button" onClick={() => share("x")} className={cls}>
        <FiTwitter className="h-3.5 w-3.5" /> Share
      </button>
      <button type="button" onClick={() => share("linkedin")} className={cls}>
        <FiLinkedin className="h-3.5 w-3.5" /> LinkedIn
      </button>
    </div>
  );
}
