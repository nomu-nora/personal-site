import Link from "next/link";
import { Button } from "@/components/ui/button";
import SectionWrapper from "@/components/common/section-wrapper";
import ProjectCard from "@/components/common/project-card";
import { getFeaturedProjects } from "@/lib/projects";

export default async function FeaturedProjects() {
  const projects = await getFeaturedProjects();

  return (
    <SectionWrapper id="projects" className="bg-muted/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Featured Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/projects">
              すべてのプロジェクトを見る
            </Link>
          </Button>
        </div>
      </div>
    </SectionWrapper>
  );
}
