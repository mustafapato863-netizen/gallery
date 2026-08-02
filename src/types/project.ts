export type ProjectCategory = "work" | "personal" | "experiment";

export type ProjectStatus = "live" | "in-progress" | "paused" | "archived";

export type ProjectAccent = "violet" | "cyan" | "pink" | "green" | "orange" | "blue";

export type ProjectIcon =
  | "clipboard"
  | "chart"
  | "cart"
  | "notes"
  | "cloud"
  | "flask";

export type Project = {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  stack: string[];
  url?: string;
  githubUrl?: string;
  docsUrl?: string;
  imageUrl?: string;
  accent?: ProjectAccent;
  icon?: ProjectIcon;
  featured?: boolean;
  updatedAt?: string;
};
