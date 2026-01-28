import { motion } from "framer-motion";
import { Flame, Shirt, Sparkles, Home, Smartphone, PawPrint } from "lucide-react";
import { ProductCategory, categoryLabels } from "@/data/products";
import type { LucideIcon } from "lucide-react";

interface CategoryNavProps {
  activeCategory: ProductCategory | "all";
  onCategoryChange: (category: ProductCategory | "all") => void;
  store: "amazon" | "shein";
}

const categoryIcons: Record<ProductCategory, LucideIcon> = {
  hot: Flame,
  moda: Shirt,
  cuidados: Sparkles,
  casa: Home,
  eletronicos: Smartphone,
  pets: PawPrint,
};

const categories: ProductCategory[] = ["hot", "moda", "cuidados", "casa", "eletronicos", "pets"];

const CategoryNav = ({ activeCategory, onCategoryChange, store }: CategoryNavProps) => {
  const accentColor = store === "amazon" ? "bg-orange-500" : "bg-pink-dark";
  const shadowColor = store === "amazon" ? "shadow-orange-500/30" : "shadow-pink-dark/30";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="mb-10"
    >
      <div className="flex flex-wrap items-center justify-center gap-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onCategoryChange("all")}
          className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all ${
            activeCategory === "all"
              ? `${accentColor} text-white shadow-lg ${shadowColor}`
              : "bg-cream/20 text-cream hover:bg-cream/30"
          }`}
        >
          Todas as Categorias
        </motion.button>

        {categories.map((category) => {
          const Icon = categoryIcons[category];
          return (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onCategoryChange(category)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all ${
                activeCategory === category
                  ? `${accentColor} text-white shadow-lg ${shadowColor}`
                  : "bg-cream/20 text-cream hover:bg-cream/30"
              }`}
            >
              <Icon className="w-4 h-4" />
              {categoryLabels[category].split(" ").slice(1).join(" ")}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};

export default CategoryNav;
