import Link from "next/link";
import { Button } from "@/components/ui/button";
import SectionWrapper from "@/components/common/section-wrapper";

export default function CTA() {
  return (
    <SectionWrapper className="bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h2 className="text-3xl md:text-4xl font-bold">
          業務効率化のご相談はお気軽に
        </h2>

        <p className="text-lg md:text-xl opacity-90">
          あなたのビジネスに最適なAI効率化ソリューションを一緒に考えましょう。<br />
          まずはお気軽にお問い合わせください。
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="min-w-[200px]"
          >
            <Link href="/contact">
              お問い合わせ
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="min-w-[200px] border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
          >
            <Link
              href="https://note.com/your-account"
              target="_blank"
              rel="noopener noreferrer"
            >
              noteで詳しく見る
            </Link>
          </Button>
        </div>
      </div>
    </SectionWrapper>
  );
}
