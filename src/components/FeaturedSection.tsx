import { motion } from "framer-motion";
import { Flame, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import { Product } from "@/data/products";

const featuredProducts: Product[] = [
  {
    id: "featured-1",
    title: "Fone Bluetooth Premium com Cancelamento de Ruído",
    images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"],
    originalPrice: "R$ 299,99",
    discountPrice: "R$ 149,90",
    discount: "-50%",
    link: "#",
    store: "amazon",
    category: "hot",
    description: "Fone de ouvido Bluetooth com cancelamento de ruído ativo.",
    region: "brasil",
  },
  {
    id: "featured-2",
    title: "Vestido Midi Elegante - Tendência Verão",
    images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400"],
    originalPrice: "R$ 189,00",
    discountPrice: "R$ 79,90",
    discount: "-58%",
    link: "#",
    store: "shein",
    category: "hot",
    description: "Vestido midi elegante perfeito para o verão.",
  },
  {
    id: "featured-3",
    title: "Kit Skincare Completo - 5 Produtos",
    images: ["https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400"],
    originalPrice: "R$ 249,00",
    discountPrice: "R$ 99,90",
    discount: "-60%",
    link: "#",
    store: "amazon",
    category: "cuidados",
    description: "Kit completo de skincare com 5 produtos essenciais.",
    region: "brasil",
  },
  {
    id: "featured-4",
    title: "Bolsa Crossbody Estilosa - Couro Sintético",
    images: ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400"],
    originalPrice: "R$ 159,00",
    discountPrice: "R$ 59,90",
    discount: "-62%",
    link: "#",
    store: "shein",
    category: "moda",
    description: "Bolsa crossbody em couro sintético de alta qualidade.",
  },
];

const FeaturedSection = () => {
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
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
