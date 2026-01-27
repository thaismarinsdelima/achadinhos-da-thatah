import { motion } from "framer-motion";
import { Calendar, Heart, Clock, ArrowRight, BookOpen } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MouseGlow from "@/components/MouseGlow";

const blogPosts = [
  {
    title: "10 Tendências de Moda que Vão Bombar em 2025",
    excerpt: "Descubra as peças que não podem faltar no seu guarda-roupa neste ano. Das cores vibrantes aos cortes clássicos reinventados!",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
    category: "Moda",
    date: "25 Jan 2025",
    readTime: "5 min",
  },
  {
    title: "Como Economizar nas Compras Online: Dicas de Ouro",
    excerpt: "Aprenda a encontrar os melhores cupons, usar cashback e nunca mais pagar o preço cheio nas suas compras favoritas!",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600",
    category: "Dicas",
    date: "22 Jan 2025",
    readTime: "7 min",
  },
  {
    title: "Skincare Coreana: Guia Completo para Iniciantes",
    excerpt: "Entenda a rotina de 10 passos que conquistou o mundo e descubra produtos acessíveis para começar hoje mesmo!",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600",
    category: "Beleza",
    date: "18 Jan 2025",
    readTime: "8 min",
  },
  {
    title: "Organização de Casa: Itens da Amazon que Mudaram Minha Vida",
    excerpt: "Produtos práticos e baratos que transformaram minha rotina. Do closet à cozinha, tudo mais organizado!",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600",
    category: "Casa",
    date: "15 Jan 2025",
    readTime: "6 min",
  },
];

const categories = ["Todos", "Moda", "Beleza", "Dicas", "Casa"];

const Blog = () => {
  return (
    <div className="min-h-screen bg-gradient-hero">
      <MouseGlow />
      <Header />
      
      <main className="pt-28 pb-20">
        <div className="container px-4">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center gap-2 bg-cream/20 backdrop-blur-sm rounded-full px-4 py-2 mb-4"
            >
              <BookOpen className="w-4 h-4 text-cream" />
              <span className="text-sm font-medium text-cream">Blog</span>
            </motion.div>
            
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-4">
              Cantinho da Tha
            </h1>
            <p className="text-cream/80 max-w-2xl mx-auto text-lg">
              Dicas, tutoriais e muito conteúdo sobre moda, beleza, casa e economia! 💕
            </p>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-3 mb-12"
          >
            {categories.map((category, index) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-5 py-2 rounded-full font-medium text-sm transition-colors ${
                  index === 0
                    ? "bg-cream text-primary"
                    : "bg-cream/20 text-cream hover:bg-cream/30"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Featured Post */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card rounded-3xl overflow-hidden mb-12"
          >
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative aspect-video md:aspect-auto">
                <img
                  src={blogPosts[0].image}
                  alt={blogPosts[0].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  Em Destaque
                </div>
              </div>
              <div className="p-8 flex flex-col justify-center">
                <span className="text-primary font-medium text-sm mb-2">
                  {blogPosts[0].category}
                </span>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-card-foreground mb-4">
                  {blogPosts[0].title}
                </h2>
                <p className="text-muted-foreground mb-6">
                  {blogPosts[0].excerpt}
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {blogPosts[0].date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {blogPosts[0].readTime}
                  </span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl w-fit hover:shadow-lg transition-shadow"
                >
                  Ler Artigo
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </div>
          </motion.article>

          {/* Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.slice(1).map((post, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="glass-card rounded-2xl overflow-hidden group hover-lift"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                    {post.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-card-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Load More */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex justify-center mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-cream text-primary font-semibold px-8 py-3 rounded-xl hover:shadow-lg transition-shadow"
            >
              Ver Mais Artigos
            </motion.button>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;