import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const WhatsAppFab = () => (
  <motion.a
    href="https://wa.me/260969369569"
    target="_blank"
    rel="noreferrer"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
    className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[hsl(140_70%_35%)] text-background flex items-center justify-center shadow-elevated hover:scale-110 transition-spring animate-glow-pulse"
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle size={24} />
    <span className="absolute inset-0 rounded-full bg-[hsl(140_70%_35%)] animate-ping opacity-20" />
  </motion.a>
);

export default WhatsAppFab;