import { motion } from "framer-motion";
import { Copy, Check, Ticket } from "lucide-react";
import { useState } from "react";

const coupons = [
  {
    code: "THA15OFF",
    description: "15% OFF em toda loja",
    store: "Amazon",
    expiry: "Válido até 30/01",
    color: "from-orange-500 to-orange-600",
  },
  {
    code: "SHEINTHA20",
    description: "20% OFF primeira compra",
    store: "Shein",
    expiry: "Válido até 28/01",
    color: "from-pink-500 to-pink-600",
  },
  {
    code: "FRETEGRATIS",
    description: "Frete Grátis acima de R$99",
    store: "Amazon",
    expiry: "Válido até 31/01",
    color: "from-coral to-coral-dark",
  },
];

const CouponCard = ({ code, description, store, expiry, color }: typeof coupons[0]) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-r ${color} p-6 text-white shadow-lg`}
    >
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -right-8 -top-8 w-32 h-32 border-4 border-white rounded-full" />
        <div className="absolute -left-4 -bottom-4 w-24 h-24 border-4 border-white rounded-full" />
      </div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-medium">
            {store}
          </span>
          <Ticket className="w-5 h-5 opacity-80" />
        </div>

        <p className="font-semibold text-lg mb-1">{description}</p>
        <p className="text-white/70 text-sm mb-4">{expiry}</p>

        <div className="flex items-center gap-3">
          <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 font-mono font-bold text-lg">
            {code}
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleCopy}
            className="bg-white text-gray-800 p-3 rounded-lg hover:bg-white/90 transition-colors"
          >
            {copied ? (
              <Check className="w-5 h-5 text-green-600" />
            ) : (
              <Copy className="w-5 h-5" />
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

const CouponSection = () => {
  return (
    <section className="py-20 bg-cream/5">
      <div className="container px-4">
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
            <Ticket className="w-4 h-4 text-cream" />
            <span className="text-sm font-medium text-cream">Cupons Exclusivos</span>
          </motion.div>
          
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-4">
            Cupons da Semana
          </h2>
          <p className="text-cream/80 max-w-2xl mx-auto">
            Cupons selecionados especialmente pra você economizar ainda mais! 💸
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {coupons.map((coupon, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <CouponCard {...coupon} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CouponSection;