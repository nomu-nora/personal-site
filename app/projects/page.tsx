export const metadata = {
  title: "Projects | 野村 浩平",
  description: "プロジェクト一覧",
};

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-7xl">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Projects
        </h1>
        <p className="text-xl text-muted-foreground mb-8">
          Phase 1: 基盤構築完了 🏗️
        </p>
        <p className="text-lg text-muted-foreground">
          Phase 3でプロジェクト一覧グリッドを実装予定
        </p>
      </div>
    </div>
  );
}
