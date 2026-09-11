"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Central opt-out for places where visitors should retain normal copy/select behavior.
 * Keep this selector reusable so context-menu, copy/cut and keyboard handling stay aligned.
 */
export const COPY_ALLOWED_SELECTOR = [
  "input",
  "textarea",
  "select",
  "option",
  "[contenteditable='true']",
  "pre",
  "code",
  ".allow-copy",
  "[data-allow-copy]",
  "[data-allow-context-menu]",
].join(", ");

const DRAG_PROTECTED = "img, picture, video, canvas, svg, [data-protected-asset]";
const LEGAL_COPY_ROUTES = ["/privacy", "/terms", "/refund-policy", "/legal"];

function isLegalCopyRoute(pathname: string | null) {
  if (!pathname) return false;
  return LEGAL_COPY_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

function closestAllowedElement(node: Node | null): Element | null {
  if (!node) return null;
  const element = node instanceof Element ? node : node.parentElement;
  return element?.closest(COPY_ALLOWED_SELECTOR) ?? null;
}

function isCopyAllowedTarget(target: EventTarget | null) {
  return target instanceof Node && Boolean(closestAllowedElement(target));
}

function isCopyAllowed(target: EventTarget | null) {
  if (isCopyAllowedTarget(target)) return true;

  // Keyboard copy/cut events can target <body> even when the actual selected text
  // lives inside an explicitly copyable contact/detail element.
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return false;

  return Boolean(
    closestAllowedElement(selection.anchorNode) ||
    closestAllowedElement(selection.focusNode)
  );
}

export function ContentProtection() {
  const pathname = usePathname();

  useEffect(() => {
    const legalCopyRoute = isLegalCopyRoute(pathname);

    // CSS text-selection protection is enabled only for general public pages.
    // Legal/compliance pages remain normally selectable/copyable.
    document.body.classList.toggle("content-protection--text", !legalCopyRoute);

    const allowCopyForEvent = (target: EventTarget | null) =>
      legalCopyRoute || isCopyAllowed(target);

    const onContextMenu = (event: MouseEvent) => {
      // Preserve the V6.77 context-menu policy exactly: only explicit functional /
      // copy-allowed elements receive the native menu. Legal routes remain
      // selectable/copyable through normal selection + clipboard shortcuts.
      if (isCopyAllowedTarget(event.target)) return;
      event.preventDefault();
    };

    const onCopy = (event: ClipboardEvent) => {
      if (allowCopyForEvent(event.target)) return;
      event.preventDefault();
    };

    const onCut = (event: ClipboardEvent) => {
      if (allowCopyForEvent(event.target)) return;
      event.preventDefault();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || event.altKey) return;

      const key = event.key.toLowerCase();
      if (key !== "c" && key !== "x") return;
      if (allowCopyForEvent(event.target)) return;

      event.preventDefault();
    };

    const onDragStart = (event: DragEvent) => {
      const target = event.target as Element | null;
      if (target?.closest(DRAG_PROTECTED)) event.preventDefault();
    };

    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("copy", onCopy);
    document.addEventListener("cut", onCut);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("dragstart", onDragStart);

    return () => {
      document.body.classList.remove("content-protection--text");
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("copy", onCopy);
      document.removeEventListener("cut", onCut);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("dragstart", onDragStart);
    };
  }, [pathname]);

  return null;
}
