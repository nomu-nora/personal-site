import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SectionWrapper from "@/components/common/section-wrapper";

export default function Skills() {
  const skillCategories = [
    {
      title: "フロントエンド",
      skills: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      icon: "💻",
    },
    {
      title: "バックエンド",
      skills: ["Node.js", "Python", "Supabase", "PostgreSQL"],
      icon: "⚙️",
    },
    {
      title: "AI/自動化",
      skills: ["Claude API", "OpenAI API", "Google Apps Script", "Zapier"],
      icon: "🤖",
    },
    {
      title: "開発ツール",
      skills: ["Git", "GitHub", "Vercel", "Docker"],
      icon: "🛠️",
    },
  ];

  return (
    <SectionWrapper id="skills">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Skills
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category) => (
            <Card key={category.title} className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="text-4xl mb-2">{category.icon}</div>
                <CardTitle className="text-lg">{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="text-sm text-muted-foreground flex items-center"
                    >
                      <span className="mr-2 text-primary">•</span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
