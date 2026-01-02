export const metadata = {
  title: "Project Detail | 野村 浩平",
  description: "プロジェクト詳細",
};

export default function ProjectDetailPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-7xl">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Project Detail
        </h1>
        <p className="text-xl text-muted-foreground mb-8">
          Phase 1: 基盤構築完了 🏗️
        </p>
        <p className="text-lg text-muted-foreground">
          Phase 3でプロジェクト詳細ページを実装予定
        </p>
      </div>
    </div>
  );
}
