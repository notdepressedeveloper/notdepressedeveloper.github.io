import { localizeHref, ui, type Locale, type Messages } from "../i18n";

export type ProjectId = keyof Messages["projectCopy"];
export type ProjectStatus = keyof Messages["projectStatus"];
export type StackLabel = keyof Messages["stackLabel"];

export interface Project {
  id: ProjectId;
  icon: string;
  status: ProjectStatus;
  stack: readonly StackLabel[];
  github?: string;
  store?: string;
  web?: string;
}

export const projects: Project[] = [
  {
    id: "last-bookmark-bender",
    icon: "🧩",
    status: "Published",
    stack: ["JavaScript", "Chrome Extension APIs", "Local Storage"],
    store:
      "https://chromewebstore.google.com/detail/plffemamedgmgknohhefbdomhgnbcbbf",
  },
  {
    id: "mock-data-generator",
    icon: "🧪",
    status: "Active",
    stack: ["JavaScript", "Browser APIs", "Test Data"],
    store:
      "https://chromewebstore.google.com/detail/dncchfcbdengdgodhbjmakoaiildjigl",
    web: "https://sevilayerkan.github.io/DataFill/",
  },
  {
    id: "docker-helper",
    icon: "🐳",
    status: "Archive / Case Study",
    stack: ["Python", "Docker", "CLI"],
  },
];

export interface LocalizedProject {
  id: ProjectId;
  icon: string;
  title: string;
  type: string;
  summary: string;
  problem: string;
  built: string;
  stack: string[];
  statusLabel: string;
  github?: string;
  store?: string;
  web?: string;
}

export function localizedProjects(locale: Locale): LocalizedProject[] {
  const messages = ui(locale);

  return projects.map((project) => {
    const copy = messages.projectCopy[project.id];

    return {
      id: project.id,
      icon: project.icon,
      title: copy.title,
      type: copy.type,
      summary: copy.summary,
      problem: copy.problem,
      built: copy.built,
      stack: project.stack.map((item) => messages.stackLabel[item]),
      statusLabel: messages.projectStatus[project.status],
      github: project.github,
      store: project.store,
      web: project.web,
    };
  });
}

export function projectHref(id: string, locale: Locale): string {
  return `${localizeHref(locale, "/projects")}#${id}`;
}

export function projectDialogId(id: string): string {
  return `project-${id}`;
}
