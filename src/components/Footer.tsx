import { motion } from "framer-motion";
import { Heart, Instagram, Sparkles, Mail, Facebook } from "lucide-react";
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
                Achadinhos da Thatah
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
                href="https://www.instagram.com/achadinhos_da_thatah/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="bg-cream/20 p-3 rounded-full text-cream hover:bg-cream hover:text-primary transition-colors"
                title="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="https://www.facebook.com/profile.php?id=61587144574385"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.95 }}
                className="bg-cream/20 p-3 rounded-full text-cream hover:bg-cream hover:text-primary transition-colors"
                title="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="https://www.tiktok.com/@achadinhos_da_tha_br"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="bg-cream/20 p-3 rounded-full text-cream hover:bg-cream hover:text-primary transition-colors"
                title="TikTok"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5"
                >
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </motion.a>
              <motion.a
                href="#"
                onClick={(e) => e.preventDefault()}
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.95 }}
                className="bg-cream/20 p-3 rounded-full text-cream hover:bg-cream hover:text-primary transition-colors cursor-default opacity-80"
                title="WhatsApp (Em breve)"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.05 12.05 0 0 0 .57 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.03 12.03 0 0 0 2.81.57A2 2 0 0 1 22 16.92z" />
                </svg>
              </motion.a>
              <motion.a
                href="mailto:hello@achadinhosepromodatha.com.br"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="bg-cream/20 p-3 rounded-full text-cream hover:bg-cream hover:text-primary transition-colors"
                title="E-mail"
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
            © Copyright 2026 - Feito com <span className="text-white">🤍</span> por Tha
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;