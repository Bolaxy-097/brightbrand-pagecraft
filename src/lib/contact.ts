// Coordonnées SCAFME utilisées dans tout le site.
export const WHATSAPP_NUMBER = "243834308039";
export const WHATSAPP_DISPLAY = "+243 834 308 039";

const DEFAULT_MESSAGE =
  "Bonjour SCAFME, je souhaite demander un devis pour une logette électrique intelligente.";

export const whatsappUrl = (message: string = DEFAULT_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
