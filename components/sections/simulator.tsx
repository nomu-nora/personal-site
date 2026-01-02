"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import SectionWrapper from "@/components/common/section-wrapper";

export default function Simulator() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!input.trim()) return;

    setIsLoading(true);

    // Simulate API call (replace with actual API later)
    setTimeout(() => {
      setResult(`「${input}」についての分析結果：

この課題は、AIを活用することで効率化が可能です。以下のアプローチが考えられます：

1. 定型作業の自動化により、月間20-30時間の削減が見込めます
2. データ入力の精度向上で、人的ミスを90%削減できます
3. 専用ツールの開発で、業務フローを50%短縮できる可能性があります

具体的な提案については、お気軽にお問い合わせください。`);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <SectionWrapper id="simulator" className="bg-muted/50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          その課題、AIで解けるか？
        </h2>
        <p className="text-muted-foreground mb-8">
          具体的な提案をご希望ですか？簡易診断をお試しください。
        </p>

        <Card className="text-left">
          <CardContent className="p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="problem" className="block text-sm font-medium mb-2">
                  解決したい課題を教えてください
                </label>
                <Textarea
                  id="problem"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="例: 毎月の請求書処理に10時間かかっている"
                  rows={4}
                  className="w-full"
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={isLoading || !input.trim()}
              >
                {isLoading ? "分析中..." : "AIで診断する"}
              </Button>
            </form>

            {result && (
              <div className="mt-6 p-4 rounded-lg bg-muted">
                <h3 className="font-bold mb-2">診断結果</h3>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                  {result}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <p className="text-sm text-muted-foreground mt-4">
          ※ この診断は簡易的なものです。より詳しい提案については、お問い合わせください。
        </p>
      </div>
    </SectionWrapper>
  );
}
