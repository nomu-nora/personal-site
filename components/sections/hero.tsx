import Link from "next/link";
import { Button } from "@/components/ui/button";
import SectionWrapper from "@/components/common/section-wrapper";

export default function Hero() {
  return (
    <SectionWrapper className="py-24 md:py-32">
      <div className="text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            野村 浩平
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-medium">
            AI効率化エンジニア
          </p>
        </div>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          中小企業向けAI効率化ツール開発。<br />
          非エンジニアでも導入可能な業務効率化ソリューションを提供。
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <Button asChild size="lg">
            <Link href="/projects">
              プロジェクトを見る
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/contact">
              お問い合わせ
            </Link>
          </Button>
        </div>
      </div>
    </SectionWrapper>
  );
}
