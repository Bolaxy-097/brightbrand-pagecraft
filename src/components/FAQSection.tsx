import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AddCircleIcon, MinusSignCircleIcon } from "hugeicons-react";

const faqs = [
  {
    question: "Qu'est-ce qu'une logette électrique intelligente ?",
    answer: "C'est un coffret qui regroupe la protection de votre installation électrique et des fonctions de suivi à distance, pour une alimentation plus sûre et mieux maîtrisée.",
  },
  {
    question: "Comment fonctionne le suivi à distance ?",
    answer: "La logette est connectée : vous pouvez consulter l'état de votre installation sans vous déplacer. Nous vous montrons comment l'utiliser lors de la mise en service.",
  },
  {
    question: "Qui s'occupe de l'installation ?",
    answer: "Nos techniciens se chargent de la pose, du raccordement et des contrôles avant la mise en service.",
  },
  {
    question: "Comment obtenir un devis ?",
    answer: "Écrivez-nous sur WhatsApp ou remplissez le formulaire de contact en décrivant votre site. Nous revenons vers vous avec une proposition adaptée.",
  },
];

const FAQSection = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const handleClick = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Column - Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className=""
          >
            <div className="inline-block px-6 py-2 bg-[#F6F8F7] border border-[#E8E8E8] rounded-[100px] mb-6">
              <p className="text-[12px] font-medium text-[#1F2420]">
                // FAQ //
              </p>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-[40px] font-medium text-foreground leading-tight">
              Vos questions, nos réponses
            </h2>
          </motion.div>

          {/* Right Column - Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-[#F7F8F7] rounded-[24px] p-2 flex flex-col gap-2"
          >
            {faqs.map((faq, index) => (
              <div
                key={index}
                onClick={() => handleClick(index)}
                className={`relative bg-background rounded-[16px] p-5 cursor-pointer transition-all duration-300 ${
                  expandedIndex === index ? "shadow-sm" : "hover:shadow-sm"
                }`}
                style={{
                  boxShadow: expandedIndex === index 
                    ? '0px 1px 4px rgba(12, 12, 13, 0.1), 0px 1px 4px rgba(12, 12, 13, 0.05)' 
                    : undefined
                }}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-[18px] font-medium text-foreground">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0">
                    {expandedIndex === index ? (
                      <MinusSignCircleIcon className="w-6 h-6 text-[#5A6B5D]" />
                    ) : (
                      <AddCircleIcon className="w-6 h-6 text-[#5A6B5D]" />
                    )}
                  </div>
                </div>
                <AnimatePresence>
                  {expandedIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="text-[15px] text-muted-foreground leading-relaxed mt-4">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
