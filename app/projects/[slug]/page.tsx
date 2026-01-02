import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import TechBadge from "@/components/common/tech-badge";
import { getProjectBySlug, getAdjacentProjects, getAllProjects } from "@/lib/projects";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";

interface ProjectDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const project = await getProjectBySlug(params.slug);

  if (!project) {
    return {
      title: "Project Not Found | 野村 浩平",
    };
  }

  return {
    title: `${project.title} | 野村 浩平`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const project = await getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = await getAdjacentProjects(params.slug);

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      {/* Back Button */}
      <div className="mb-8">
        <Button asChild variant="ghost">
          <Link href="/projects">
            <ArrowLeft className="mr-2 h-4 w-4" />
            プロジェクト一覧に戻る
          </Link>
        </Button>
      </div>

      {/* Main Image */}
      <div className="relative aspect-video w-full mb-8 rounded-lg overflow-hidden bg-muted">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Title and Description */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          {project.title}
        </h1>
        <p className="text-xl text-muted-foreground mb-4">
          {project.description}
        </p>
        {project.date && (
          <p className="text-sm text-muted-foreground">
            {project.date}
          </p>
        )}
      </div>

      {/* Technologies */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">使用技術</h2>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <TechBadge key={tech}>{tech}</TechBadge>
          ))}
        </div>
      </div>

      {/* Long Description */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">詳細</h2>
        <div className="prose prose-lg max-w-none text-muted-foreground">
          <p className="whitespace-pre-wrap">{project.longDescription}</p>
        </div>
      </div>

      {/* Screenshots */}
      {project.images && project.images.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">スクリーンショット</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.images.map((image, index) => (
              <div
                key={index}
                className="relative aspect-video rounded-lg overflow-hidden bg-muted"
              >
                <Image
                  src={image}
                  alt={`${project.title} screenshot ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Links */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-4">リンク</h2>
        <div className="flex flex-col sm:flex-row gap-4">
          {project.demoUrl && (
            <Button asChild>
              <Link href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                デモを見る
              </Link>
            </Button>
          )}
          {project.githubUrl && (
            <Button asChild variant="outline">
              <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" />
                GitHubで見る
              </Link>
            </Button>
          )}
        </div>
      </div>

      {/* Navigation to Previous/Next Projects */}
      <div className="border-t pt-8">
        <h2 className="text-2xl font-bold mb-4">他のプロジェクト</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {prev && (
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-2">← 前のプロジェクト</p>
                <Link href={`/projects/${prev.slug}`} className="font-semibold hover:text-primary">
                  {prev.title}
                </Link>
              </CardContent>
            </Card>
          )}
          {next && (
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-2">次のプロジェクト →</p>
                <Link href={`/projects/${next.slug}`} className="font-semibold hover:text-primary">
                  {next.title}
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
