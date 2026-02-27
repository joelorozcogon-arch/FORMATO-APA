export type ContentType =
  | "heading1"
  | "heading2"
  | "heading3"
  | "paragraph"
  | "list"
  | "indented-list"
  | "example"
  | "table"
  | "image-bar-chart";

export interface ContentItem {
  type: ContentType;
  content: string | string[] | TableData | ExampleData;
}

export interface ExampleData {
  title: string;
  description?: string[];
  citation?: string[];
  reference?: string;
}

export interface TableData {
  title: string;
  subtitle: string;
  headers: string[];
  rows: (string | string[])[][];
  source: string;
  note?: string;
}

export interface Subsection {
  id: string;
  title: string;
  content: ContentItem[];
  component?: 'CitationGenerator';
}

export interface GuideSection {
  id: string;
  title: string;
  subsections: Subsection[];
}
