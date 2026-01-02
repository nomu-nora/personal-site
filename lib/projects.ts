import type { Project } from "@/types";
import projectsData from "@/data/projects.json";

// Re-export Project type for convenience
export type { Project };

/**
 * 全プロジェクトを取得
 */
export async function getAllProjects(): Promise<Project[]> {
  return projectsData as Project[];
}

/**
 * 注目プロジェクトを取得（featured: true）
 */
export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = projectsData as Project[];
  return projects.filter((project) => project.featured);
}

/**
 * スラッグでプロジェクトを取得
 */
export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = projectsData as Project[];
  const project = projects.find((project) => project.slug === slug);
  return project || null;
}

/**
 * プロジェクトの前後を取得（ナビゲーション用）
 */
export async function getAdjacentProjects(slug: string): Promise<{
  prev: Project | null;
  next: Project | null;
}> {
  const projects = projectsData as Project[];
  const currentIndex = projects.findIndex((project) => project.slug === slug);

  if (currentIndex === -1) {
    return { prev: null, next: null };
  }

  const prev = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const next =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return { prev, next };
}
