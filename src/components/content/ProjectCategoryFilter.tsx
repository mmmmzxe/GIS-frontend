interface ProjectCategoryFilterProps {
  categories: string[];
  activeCategory: string;
  allLabel: string;
  onSelect: (category: string) => void;
}

export default function ProjectCategoryFilter({ categories, activeCategory, allLabel, onSelect }: ProjectCategoryFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 md:gap-4 mb-12">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            activeCategory === category
              ? "bg-primary text-primary-foreground"
              : "bg-card text-muted-foreground hover:text-foreground hover:bg-card/80 border border-[var(--gis-border)]"
          }`}
        >
          {category === "All" ? allLabel : category}
        </button>
      ))}
    </div>
  );
}