
"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const handleWhatsAppClick = () => {
    window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({
      event: "whatsapp_click",
      button_location: "floating",
      button_name: "WhatsApp flutuante",
    });
  };

  return (
    <motion.a
      href="https://wa.me/5544988435752?text=Ol%C3%A1%2C%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es"
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 z-50"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <div className="bg-green-500 text-white p-4 rounded-full shadow-lg">
        <MessageCircle className="h-6 w-6" />
      </div>
    </motion.a>
  );
};

export default WhatsAppButton;
