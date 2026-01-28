import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ExternalLink, Tag, Star, ChevronLeft, ChevronRight, ShoppingCart, Heart } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MouseGlow from "@/components/MouseGlow";
import { getProductById, regionLabels } from "@/data/products";
import { Button } from "@/components/ui/button";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || "");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-cream mb-4">Produto não encontrado</h1>
          <Link to="/" className="text-primary hover:underline">
            Voltar para o início
          </Link>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const backPath = product.store === "amazon" ? "/amazon" : "/shein";
  const storeColor = product.store === "amazon" ? "bg-orange-500" : "bg-pink-dark";

  return (
    <div className="min-h-screen bg-gradient-hero">
      <MouseGlow />
      <Header />

      <main className="pt-28 pb-20">
        <div className="container px-4">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <Link
              to={backPath}
              className="inline-flex items-center gap-2 text-cream/80 hover:text-cream transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar para {product.store === "amazon" ? "Amazon" : "Shein"}
            </Link>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative"
            >
              {/* Main Image */}
              <div className="relative aspect-square rounded-3xl overflow-hidden glass-card">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    src={product.images[currentImageIndex]}
                    alt={product.title}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Navigation Arrows */}
                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5 text-secondary" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
                    >
                      <ChevronRight className="w-5 h-5 text-secondary" />
                    </button>
                  </>
                )}

                {/* Discount Badge */}
                {product.discount && (
                  <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                    <Tag className="w-4 h-4" />
                    {product.discount}
                  </div>
                )}

                {/* Favorite Button */}
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="absolute top-4 right-4 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-colors"
                >
                  <Heart
                    className={`w-5 h-5 transition-colors ${
                      isFavorite ? "fill-pink-dark text-pink-dark" : "text-secondary"
                    }`}
                  />
                </button>
              </div>

              {/* Thumbnail Gallery */}
              {product.images.length > 1 && (
                <div className="flex gap-3 mt-4 justify-center">
                  {product.images.map((image, index) => (
                    <motion.button
                      key={index}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-colors ${
                        currentImageIndex === index
                          ? "border-primary"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.title} - Imagem ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </motion.button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col"
            >
              {/* Store & Region Badge */}
              <div className="flex items-center gap-3 mb-4">
                <span className={`${storeColor} text-white px-4 py-1.5 rounded-full text-sm font-semibold`}>
                  {product.store === "amazon" ? "Amazon" : "Shein"}
                </span>
                {product.region && (
                  <span className="bg-cream/20 text-cream px-4 py-1.5 rounded-full text-sm font-medium">
                    {regionLabels[product.region]}
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 className="font-display text-3xl md:text-4xl font-bold text-cream mb-4">
                {product.title}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <span className="text-cream/70 text-sm">(127 avaliações)</span>
              </div>

              {/* Price */}
              <div className="glass-card rounded-2xl p-6 mb-6">
                <div className="flex items-baseline gap-3 mb-2">
                  {product.originalPrice && (
                    <span className="text-cream/60 line-through text-xl">
                      {product.originalPrice}
                    </span>
                  )}
                  <span className="text-4xl font-bold text-primary">
                    {product.discountPrice}
                  </span>
                </div>
                {product.discount && (
                  <p className="text-accent font-medium">
                    Você economiza {product.discount}!
                  </p>
                )}
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-cream font-semibold mb-2">Descrição</h3>
                <p className="text-cream/80 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* CTA Button */}
              <motion.a
                href={product.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`${storeColor} text-white font-bold py-4 px-8 rounded-xl flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-shadow`}
              >
                <ShoppingCart className="w-5 h-5" />
                Comprar Agora
                <ExternalLink className="w-4 h-4" />
              </motion.a>

              <p className="text-cream/60 text-center text-sm mt-4">
                Você será redirecionado para o site oficial da loja
              </p>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;
