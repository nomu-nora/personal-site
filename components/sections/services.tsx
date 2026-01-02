import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SectionWrapper from "@/components/common/section-wrapper";

export default function Services() {
  const services = [
    {
      id: "s1",
      title: "AI自動化ワークフロー",
      description:
        "定型業務、請求書処理、データ入力作業をAIで自動化し、人的ミスをゼロにします。",
      icon: "⚡",
    },
    {
      id: "s2",
      title: "カスタムAIチャットボット",
      description:
        "社内ナレッジや顧客対応を最適化する、貴社専用のインテリジェントなチャットUIを構築します。",
      icon: "💬",
    },
    {
      id: "s3",
      title: "データ分析・可視化AI",
      description:
        "散らばったデータをAIが要約・分析。経営判断に必要なインサイトをリアルタイムで提供します。",
      icon: "📊",
    },
  ];

  return (
    <SectionWrapper id="services" className="bg-muted/50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            業務効率化ソリューション
          </h2>
          <div className="w-20 h-1 bg-primary opacity-50"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card
              key={service.id}
              className="border-2 hover:translate-y-[-4px] transition-all"
            >
              <CardHeader>
                <div className="text-4xl mb-6">{service.icon}</div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
