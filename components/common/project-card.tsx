import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import TechBadge from "./tech-badge";
import type { Project } from "@/lib/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  // Display only first 3 technologies
  const displayTechs = project.technologies.slice(0, 3);
  const hasMoreTechs = project.technologies.length > 3;

  return (
    <Card className="overflow-hidden h-full flex flex-col transition-shadow hover:shadow-lg">
      <div className="relative aspect-video w-full bg-muted">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <CardHeader>
        <CardTitle>{project.title}</CardTitle>
        <CardDescription>{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="flex flex-wrap gap-2">
          {displayTechs.map((tech) => (
            <TechBadge key={tech}>{tech}</TechBadge>
          ))}
          {hasMoreTechs && (
            <TechBadge>+{project.technologies.length - 3}</TechBadge>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/projects/${project.slug}`}>
            詳しく見る
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
