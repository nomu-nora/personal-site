import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SectionWrapper from "@/components/common/section-wrapper";

export default function Services() {
  const services = [
    {
      id: "s1",
      title: "業務の自動化",
      description:
        "定型業務、請求書処理、データ入力作業を自動化し、人的ミスをなくします。",
      icon: "⚡",
    },
    {
      id: "s2",
      title: "AIチャット対応",
      description:
        "社内のノウハウや顧客対応を、御社専用のAIチャットで効率化します。",
      icon: "💬",
    },
    {
      id: "s3",
      title: "データ分析",
      description:
        "散らばったデータをAIが要約・分析。経営判断に必要な情報をすぐに提供します。",
      icon: "📊",
    },
  ];

  return (
    <SectionWrapper id="services" className="bg-muted/50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            できること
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
