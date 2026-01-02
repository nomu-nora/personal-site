import Link from "next/link";
import { Button } from "@/components/ui/button";
import SectionWrapper from "@/components/common/section-wrapper";

export default function CTA() {
  return (
    <SectionWrapper className="bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h2 className="text-3xl md:text-4xl font-bold">
          新しい効率化の形を、<br />
          一緒に作りましょう。
        </h2>

        <p className="text-lg md:text-xl opacity-90">
          技術的な質問から具体的な開発相談まで、お気軽にお問い合わせください。<br />
          通常、24時間以内に返信いたします。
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
