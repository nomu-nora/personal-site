import ProjectCard from "@/components/common/project-card";
import { getAllProjects } from "@/lib/projects";

export const metadata = {
  title: "Projects | 野村 浩平",
  description: "プロジェクト一覧。中小企業向けAI効率化ツール開発の実績をご紹介します。",
};

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <div className="container mx-auto px-4 py-16 max-w-7xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Projects
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          これまでに手がけたプロジェクトの一覧です。<br />
          製造業の現場で実際に使われている実用的なソリューションをご覧ください。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
