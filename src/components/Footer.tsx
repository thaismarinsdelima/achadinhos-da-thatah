import { motion } from "framer-motion";
import { Heart, Instagram, Sparkles, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-cream/10 backdrop-blur-sm border-t border-cream/20">
      <div className="container px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-cream" />
              <span className="font-display text-xl font-bold text-cream">
                Achadinhos da Tha
              </span>
            </Link>
            <p className="text-cream/80 text-sm">
              Selecionando os melhores produtos e promoções da internet pra você economizar com estilo! 💕
            </p>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold text-cream mb-4">Navegação</h4>
            <ul className="space-y-2">
              {[
                { name: "Início", path: "/" },
                { name: "Amazon", path: "/amazon" },
                { name: "Shein", path: "/shein" },
                { name: "Cantinho da Tha", path: "/blog" },
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-cream/70 hover:text-cream transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold text-cream mb-4">Redes Sociais</h4>
            <div className="flex gap-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="bg-cream/20 p-3 rounded-full text-cream hover:bg-cream hover:text-primary transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.95 }}
                className="bg-cream/20 p-3 rounded-full text-cream hover:bg-cream hover:text-primary transition-colors"
              >
                <Mail className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-cream/20 mt-8 pt-8 text-center"
        >
          <p className="text-cream/60 text-sm flex items-center justify-center gap-1">
            Feito com <Heart className="w-4 h-4 text-accent fill-accent animate-bounce-gentle" /> por Tha © 2025
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;