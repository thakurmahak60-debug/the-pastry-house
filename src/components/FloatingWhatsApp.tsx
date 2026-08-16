import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const whatsappNumber = '919876543210'; // Replace or customize
  const message = encodeURIComponent("Hi The Pastry House! I'd like to order a cake.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0, scale: 0.8 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={{
        delay: 2,
        duration: 0.7,
        type: 'spring',
        stiffness: 150,
        damping: 15,
      }}
      className="fixed bottom-6 right-6 z-40"
    >
      {/* Subtle ambient pulse ring */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{
          scale: [1, 1.35, 1.5],
          opacity: [0.6, 0.2, 0],
        }}
        transition={{
          delay: 2.7,
          duration: 2.5,
          repeat: Infinity,
          repeatDelay: 2.5,
          ease: 'easeOut',
        }}
        className="absolute inset-0 rounded-full bg-[#25D366] -z-10 pointer-events-none"
      />

      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order on WhatsApp"
        animate={{
          scale: [1, 1.06, 1],
        }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          repeatDelay: 3.8,
          ease: 'easeInOut',
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="bg-[#25D366] hover:bg-[#128C7E] text-white p-4 rounded-full shadow-2xl transition-colors duration-300 flex items-center space-x-2 group border-2 border-white relative cursor-pointer"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="hidden sm:inline text-xs uppercase tracking-widest font-bold pr-1">
          Order on WhatsApp
        </span>
      </motion.a>
    </motion.div>
  );
};
