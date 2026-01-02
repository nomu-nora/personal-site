import Link from "next/link";
import { Button } from "@/components/ui/button";
import SectionWrapper from "@/components/common/section-wrapper";

export default function Hero() {
  return (
    <SectionWrapper className="py-24 md:py-32">
      <div className="max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
          中小企業の『時間』を<br />
          <span className="text-primary">AIで創出する。</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-12 leading-relaxed">
          AI効率化ツール開発を専門とするエンジニア、野村 幸平のポートフォリオ。<br />
          複雑な業務をシンプルに、属人化した作業を自動に。<br />
          貴社の成長を加速させる最適なソリューションを提供します。
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild size="lg">
            <Link href="/contact">
              無料で相談する
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/projects">
              実績を見る
            </Link>
          </Button>
        </div>
      </div>
    </SectionWrapper>
  );
}
