import { motion } from "framer-motion";
import { ExternalLink, Tag, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { id, title, images, originalPrice, discountPrice, discount, store } = product;

  return (
    <Link to={`/produto/${id}`} className="group block">
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
      >
        <div className="glass-card rounded-2xl overflow-hidden hover-lift">
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden bg-white">
            <img
              src={images[0]}
              alt={title}
              className="w-full h-full object-contain p-2 group-hover:scale-110 transition-transform duration-500"
            />

            {/* Discount Badge */}
            {discount && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-3 left-3 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1"
              >
                <Tag className="w-3 h-3" />
                {discount}
              </motion.div>
            )}

            {/* Store Badge */}
            <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${store === "amazon"
              ? "bg-orange-500 text-white"
              : "bg-pink-dark text-white"
              }`}>
              {store === "amazon" ? "Amazon" : "Shein"}
            </div>

            {/* Image Count Badge */}
            {images.length > 1 && (
              <div className="absolute bottom-3 right-3 bg-black/60 text-white px-2 py-1 rounded-full text-xs font-medium">
                +{images.length - 1} fotos
              </div>
            )}

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileHover={{ opacity: 1, scale: 1 }}
                className="bg-cream text-primary p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ExternalLink className="w-5 h-5" />
              </motion.div>
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            <h3 className="font-medium text-card-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
              {title}
            </h3>

            <div className="flex items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-3 h-3 ${i < (product.rating || 5) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
              ))}
            </div>

            <div className="flex items-center gap-2">
              {originalPrice && (
                <span className="text-muted-foreground line-through text-sm">
                  {originalPrice}
                </span>
              )}
              <span className="text-lg font-bold text-primary">
                {discountPrice}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default ProductCard;
