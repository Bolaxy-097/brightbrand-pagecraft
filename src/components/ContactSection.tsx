import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/contact";

const ContactSection = () => {
  return (
    <section id="contact" className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#1F2420] rounded-[24px] p-8 md:p-12 lg:p-16 grid lg:grid-cols-2 gap-10 items-center"
        >
          <div>
            <div className="inline-block px-6 py-2 bg-white/10 border border-white/15 rounded-[100px] mb-4">
              <p className="text-[12px] font-medium text-white">// Contact //</p>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-[40px] font-medium text-white leading-tight mb-4">
              Parlons de votre installation électrique
            </h2>
            <p className="text-white/75 leading-relaxed max-w-lg">
              Décrivez-nous votre site et vos besoins : nous vous répondons directement sur WhatsApp et préparons
              votre devis.
            </p>
          </div>

          <div className="bg-[#2A2F2B] rounded-[20px] p-6 md:p-8 flex flex-col gap-5">
            <div>
              <p className="text-sm text-white/60 mb-1">WhatsApp</p>
              <p className="text-2xl md:text-3xl font-medium text-white">{WHATSAPP_DISPLAY}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1FAF5A] hover:bg-[#1A994E] text-white px-6 h-12 text-base font-medium transition-colors"
              >
                <MessageCircle size={20} />
                Écrire sur WhatsApp
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-foreground hover:bg-white/90 py-2 pr-2 pl-6 h-12 text-base font-medium transition-colors"
              >
                Demander un devis
                <span className="bg-foreground rounded-full p-2">
                  <ArrowUpRight size={18} className="text-background" />
                </span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
