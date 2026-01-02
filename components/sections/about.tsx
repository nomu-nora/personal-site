import SectionWrapper from "@/components/common/section-wrapper";

export default function About() {
  const stats = [
    { label: "プロジェクト実績", value: "10+" },
    { label: "顧客満足度", value: "100%" },
    { label: "業務効率化", value: "平均40%" },
  ];

  return (
    <SectionWrapper id="about" className="bg-muted/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          About
        </h2>

        <div className="space-y-8">
          <div className="text-lg text-muted-foreground leading-relaxed">
            <p className="mb-4">
              製造業の現場で培った経験を活かし、中小企業の業務効率化を支援しています。
              特に10〜50名規模の製造業に特化し、非エンジニアでも使える実践的なツール開発を得意としています。
            </p>
            <p>
              MVP開発から本格運用まで、お客様と伴走しながら最適なソリューションを提供。
              現場の声を大切にし、使いやすさと実用性を重視した開発を心がけています。
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="text-center p-6 rounded-lg bg-background border"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
