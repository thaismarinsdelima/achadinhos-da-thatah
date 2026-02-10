import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";

const navItems = [
  { name: "Início", path: "/" },
  { name: "Amazon", path: "/amazon" },
  { name: "Shein", path: "/shein" },
  { name: "Achadinhos do Dia", path: "/achadinhos-do-dia" },
  { name: "Presentes Criativos", path: "/presentes-criativos" },
  { name: "Virais da Internet", path: "/virais-da-internet" },
  { name: "Cantinho da Tha", path: "/blog" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-4 mt-4">
        <nav className="glass-card rounded-2xl px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <Sparkles className="w-6 h-6 text-primary" />
              </motion.div>
              <span className="font-display text-xl font-bold text-card-foreground">
                Achadinhos da Thatah
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="relative group"
                >
                  <span
                    className={`text-sm font-medium transition-colors ${location.pathname === item.path
                        ? "text-primary"
                        : "text-card-foreground hover:text-primary"
                      }`}
                  >
                    {item.name}
                  </span>
                  <motion.div
                    className="absolute -bottom-1 left-0 h-0.5 bg-primary rounded-full"
                    initial={{ width: 0 }}
                    animate={{
                      width: location.pathname === item.path ? "100%" : 0,
                    }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.2 }}
                  />
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-card-foreground hover:text-primary transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          <motion.div
            initial={false}
            animate={{
              height: isOpen ? "auto" : 0,
              opacity: isOpen ? 1 : 0,
            }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden md:hidden"
          >
            <div className="pt-4 pb-2 space-y-2">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.path}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: isOpen ? 0 : -20, opacity: isOpen ? 1 : 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`block py-2 px-4 rounded-lg text-sm font-medium transition-colors ${location.pathname === item.path
                        ? "bg-primary text-primary-foreground"
                        : "text-card-foreground hover:bg-primary/10"
                      }`}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;