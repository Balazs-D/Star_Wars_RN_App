export type MarkdownBlock =
  | { type: "h1" | "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "li"; text: string }
  | { type: "code"; text: string };
