import { motion } from "framer-motion";
import { Region, regionLabels } from "@/data/products";

interface RegionSelectorProps {
  activeRegion: Region;
  onRegionChange: (region: Region) => void;
  availableRegions?: Region[];
}

const defaultRegions: Region[] = ["brasil", "espanha", "eua"];

const RegionSelector = ({ activeRegion, onRegionChange, availableRegions }: RegionSelectorProps) => {
  const regionsToDisplay = availableRegions || defaultRegions;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="flex flex-wrap items-center justify-center gap-3 mb-8"
    >
      <span className="text-cream/70 text-sm font-medium mr-2">Selecione a loja:</span>
      {regionsToDisplay.map((region) => (
        <motion.button
          key={region}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onRegionChange(region)}
          className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all ${activeRegion === region
            ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30"
            : "bg-cream/20 text-cream hover:bg-cream/30"
            }`}
        >
          {regionLabels[region]}
        </motion.button>
      ))}
    </motion.div>
  );
};

export default RegionSelector;
