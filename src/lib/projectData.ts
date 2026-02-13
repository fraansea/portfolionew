import { getStoredProjects, saveProjects } from "./adminStorage";

export interface ProjectSectionImage {
  url: string;
  visible: boolean;
}

export interface ProjectOverviewSection {
  title: string;
  description: string;
  images: ProjectSectionImage[];
}

export interface ProjectDataInterface {
  id: string;
  type: string;
  title: string;
  live_link: string;
  description: string;
  titleImageUrl: string;
  /** New format: multiple sections. Migrated from subTitle/subDescription/subImage1/subImage2 if absent. */
  sections?: ProjectOverviewSection[];
  /** @deprecated Use sections instead */
  subTitle?: string;
  subDescription?: string;
  subImage1?: string;
  subImage2?: string;
}

function migrateToSections(p: ProjectDataInterface): ProjectDataInterface {
  if (p.sections && p.sections.length > 0) return p;
  return {
    ...p,
    sections: [
      {
        title: p.subTitle ?? "Solution",
        description: p.subDescription ?? "",
        images: [
          { url: p.subImage1 ?? "", visible: true },
          { url: p.subImage2 ?? "", visible: true },
        ].filter((img) => img.url),
      },
    ],
  };
}

const defaultProjectData: ProjectDataInterface[] = [
  {
    id: "studioaoi",
    type: "website",
    title: "Studio Aoi",
    live_link: "https://studioaoi.in",
    description: "description",
    titleImageUrl:
      "https://cdn.builder.io/api/v1/image/assets/75b8460b6ce84d6296a26b9d9db8bac5/03ca7b8b101ba0dc69b2a0e52c58028c08873bec?placeholderIfAbsent=true",
    sections: [
      {
        title: "Solution",
        description:
          "To meet the needs of Aero's users, the design solution focused on a balance of user-centric functionality and visual appeal.",
        images: [
          {
            url: "https://cdn.builder.io/api/v1/image/assets/75b8460b6ce84d6296a26b9d9db8bac5/9a777125ef46e0ea5917e4d128e0a91f9e65238d?placeholderIfAbsent=true",
            visible: true,
          },
          {
            url: "https://cdn.builder.io/api/v1/image/assets/75b8460b6ce84d6296a26b9d9db8bac5/d1be9bec36bfa6e387d2895190ed329756ef3646?placeholderIfAbsent=true",
            visible: true,
          },
        ],
      },
    ],
  },
];

/** Seed localStorage with default projects if empty (first-time setup). */
export const seedProjectsIfEmpty = (): void => {
  const stored = getStoredProjects();
  if (stored.length === 0 && defaultProjectData.length > 0) {
    saveProjects(defaultProjectData);
  }
};

/** Merge admin projects with defaults. Admin projects override same IDs. Migrates old format to sections. */
export const getProjects = (): ProjectDataInterface[] => {
  seedProjectsIfEmpty();
  const stored = getStoredProjects();
  const byId = new Map<string, ProjectDataInterface>();
  for (const p of defaultProjectData) byId.set(p.id, migrateToSections(p));
  for (const p of stored) byId.set(p.id, migrateToSections(p));
  return Array.from(byId.values());
};

/** @deprecated Use getProjects() for merged data including admin additions */
export const projectData = defaultProjectData;
