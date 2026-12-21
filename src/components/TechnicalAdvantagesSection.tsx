import { motion } from "framer-motion";
import { ShieldCheck, Wifi, Wrench, Check } from "lucide-react";

const advantages = [
  {
    icon: ShieldCheck,
    title: "Protection contre les surtensions",
    description:
      "Chaque logette intègre une protection qui préserve vos équipements des surtensions et des défauts du réseau.",
    points: ["Équipements sensibles protégés", "Coupure en cas de défaut", "Moins de pannes et de dégâts"],
  },
  {
    icon: Wifi,
    title: "Suivi à distance",
    description:
      "Gardez un œil sur votre installation électrique où que vous soyez, sans vous déplacer jusqu'à la logette.",
    points: ["État de l'installation consultable à distance", "Anomalies repérées plus tôt", "Interventions mieux ciblées"],
  },
  {
    icon: Wrench,
    title: "Installation fiable",
    description:
      "Nos équipes posent, raccordent et mettent en service votre logette avec soin, pour une installation durable.",
    points: ["Pose et raccordement par nos techniciens", "Contrôles avant mise en service", "Accompagnement après l'installation"],
  },
];

const TechnicalAdvantagesSection = () => {
  return (
    <section id="avantages" className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:max-w-xl"
          >
            <div className="inline-block px-6 py-2 bg-[#F6F8F7] border border-[#E8E8E8] rounded-[100px] mb-4">
              <p className="text-[12px] font-medium text-[#1F2420]">// Avantages techniques //</p>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-[40px] font-medium text-foreground leading-tight">
              Ce qui fait la différence d'une logette SCAFME
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground lg:max-w-xs lg:text-right lg:pt-12"
          >
            Trois engagements techniques pour une installation électrique sûre et sous contrôle.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {advantages.map((advantage, index) => {
            const dark = index === advantages.length - 1;
            return (
              <motion.div
                key={advantage.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`rounded-[20px] p-2 flex flex-col ${dark ? "bg-[#1F2420]" : "bg-[#F7F8F7]"}`}
              >
                <div
                  className={`rounded-[16px] p-5 mb-2 ${dark ? "bg-[#2A2F2B]" : "bg-white"}`}
                  style={{
                    boxShadow: "0px 1px 4px rgba(12, 12, 13, 0.1), 0px 1px 4px rgba(12, 12, 13, 0.05)",
                  }}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                      dark ? "bg-white/10" : "bg-[#EFF1EF]"
                    }`}
                  >
                    <advantage.icon className={`w-6 h-6 ${dark ? "text-white" : "text-[#1F2420]"}`} strokeWidth={1.5} />
                  </div>
                  <h3 className={`text-xl font-semibold mb-2 ${dark ? "text-white" : "text-foreground"}`}>
                    {advantage.title}
                  </h3>
                  <p className={`text-sm leading-relaxed ${dark ? "text-white/80" : "text-muted-foreground"}`}>
                    {advantage.description}
                  </p>
                </div>

                <ul className="space-y-3 px-3 py-4 flex-1">
                  {advantage.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#FF520A]" />
                      <span className={dark ? "text-white/90" : "text-foreground"}>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechnicalAdvantagesSection;
