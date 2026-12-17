import { Fragment, type ReactNode } from "react";

export function highlightText(
  text: string,
  highlights: { match: string; className: string }[],
): { text: string; className?: string }[] {
  const parts: { text: string; className?: string }[] = [{ text }];
  for (const { match, className } of highlights) {
    const next: typeof parts = [];
    for (const part of parts) {
      if (part.className) {
        next.push(part);
        continue;
      }
      const segments = part.text.split(match);
      for (let i = 0; i < segments.length; i++) {
        next.push({ text: segments[i] });
        if (i < segments.length - 1) {
          next.push({ text: match, className });
        }
      }
    }
    parts.length = 0;
    parts.push(...next);
  }
  return parts.filter((p) => p.text.length > 0);
}

export function renderHighlighted(
  text: string,
  highlights: { match: string; className: string }[],
): ReactNode {
  return highlightText(text, highlights).map((part, i) =>
    part.className ? (
      <span key={i} className={part.className}>
        {part.text}
      </span>
    ) : (
      <Fragment key={i}>{part.text}</Fragment>
    ),
  );
}
