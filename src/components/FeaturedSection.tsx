import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Flame, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import { useProducts } from "@/hooks/useProducts";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

type StoreFilter = "all" | "amazon-br" | "shein-br" | "amazon-eua" | "shein-eu";

interface StoreTab {
  id: StoreFilter;
  label: string;
  flag: string;
}

const storeTabs: StoreTab[] = [
  { id: "all", label: "Todos", flag: "🌎" },
  { id: "amazon-br", label: "Amazon Brasil", flag: "🇧🇷" },
  { id: "shein-br", label: "Shein Brasil", flag: "🇧🇷" },
  { id: "amazon-eua", label: "Amazon EUA", flag: "🇺🇸" },
  { id: "shein-eu", label: "Shein Europa", flag: "🇪🇺" },
];

const FeaturedSection = () => {
  const [activeStore, setActiveStore] = useState<StoreFilter>("all");

  // Map tabs to query filters. We remove 'category' to show ALL products as requested.
  const queryFilters = {
    "all": { store: undefined, region: undefined },
    "amazon-br": { store: "amazon", region: "brasil" },
    "shein-br": { store: "shein", region: "brasil" },
    "amazon-eua": { store: "amazon", region: "eua" },
    "shein-eu": { store: "shein", region: "europa" },
  } as const;

  const currentFilters = queryFilters[activeStore];

  const { products, loading } = useProducts(
    activeStore === 'all'
      ? {} // Fetch all if 'all' is selected
      : {
        store: currentFilters.store as any,
        region: currentFilters.region as any,
      }
  );

  const displayedProducts = useMemo(() => {
    if (loading) return [];
    let result = [...products];

    // Randomize if 'all' is selected
    if (activeStore === 'all') {
      for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
      }
    }
    return result;
  }, [products, activeStore, loading]);

  return (
    <section className="py-20 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cream/5 to-transparent" />

      <div className="container px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-cream/20 backdrop-blur-sm rounded-full px-4 py-2 mb-4"
          >
            <Flame className="w-4 h-4 text-cream" />
            <span className="text-sm font-medium text-cream">Em Alta</span>
          </motion.div>

          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-4">
            Ofertas Imperdíveis
          </h2>
          <p className="text-cream/80 max-w-2xl mx-auto">
            Produtos selecionados com os melhores descontos da semana. Não perca essas oportunidades! 🔥
          </p>
        </motion.div>

        {/* Store Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {storeTabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveStore(tab.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all flex items-center gap-2 ${activeStore === tab.id
                ? "bg-cream text-primary shadow-lg"
                : "bg-cream/20 text-cream hover:bg-cream/30"
                }`}
            >
              <span>{tab.flag}</span>
              {tab.label}
            </motion.button>
          ))}
        </motion.div>

        <div className="mb-12 px-4 md:px-12">
          {loading ? (
            <div className="col-span-4 text-center text-cream">Carregando ofertas...</div>
          ) : (
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {displayedProducts.map((product, index) => (
                  <CarouselItem key={product.id} className="pl-4 md:basis-1/2 lg:basis-1/4 h-full">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="h-full"
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex -left-12 bg-white/10 hover:bg-white/20 text-cream border-none" />
              <CarouselNext className="hidden md:flex -right-12 bg-white/10 hover:bg-white/20 text-cream border-none" />
            </Carousel>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center gap-4"
        >
          <Link to="/amazon">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-2 bg-cream text-primary font-semibold px-6 py-3 rounded-xl hover:shadow-lg transition-shadow"
            >
              Ver Amazon
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </Link>
          <Link to="/shein">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-2 bg-secondary text-secondary-foreground font-semibold px-6 py-3 rounded-xl hover:shadow-lg transition-shadow"
            >
              Ver Shein
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedSection;
