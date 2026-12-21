import { motion } from "framer-motion";
const benefits = [{
  title: "Des équipements préservés",
  description: "La protection contre les surtensions limite les dégâts sur vos appareils et vos machines.",
  filled: 1
}, {
  title: "Moins d'interruptions",
  description: "Une installation mieux protégée et mieux suivie, c'est moins de pannes qui arrêtent votre activité.",
  filled: 2
}, {
  title: "Des personnes en sécurité",
  description: "Un tableau électrique sûr réduit les risques pour vos occupants, vos équipes et vos locaux.",
  filled: 4
}, {
  title: "Une vision claire",
  description: "Le suivi à distance vous montre l'état de votre installation sans attendre un passage sur site.",
  filled: 4
}, {
  title: "Des interventions plus simples",
  description: "Quand un problème survient, vous savez où regarder et nos techniciens interviennent mieux préparés.",
  filled: 5
}, {
  title: "L'esprit tranquille",
  description: "Une logette posée dans les règles et suivie dans le temps : vous pouvez vous concentrer sur l'essentiel.",
  filled: 6
}];
const ProgressIndicator = ({
  filled
}: {
  filled: number;
}) => {
  return <div className="mb-6 flex items-start justify-end gap-[8px]">
      {Array.from({
      length: 6
    }).map((_, i) => <div key={i} className={`w-[12px] h-[26px] rounded-full ${i < filled ? "bg-[#FF7732]" : "border-2 border-[#FF7732]/40 bg-transparent"}`} style={{
      transform: "rotate(30deg)"
    }} />)}
    </div>;
};
const BenefitsSection = () => {
  return <section className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <div>
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} className="inline-block px-6 py-2 bg-[#F6F8F7] border border-[#E8E8E8] rounded-[100px] mb-2">
              <p className="text-[12px] font-medium text-[#1F2420]">
                // Bénéfices //
              </p>
            </motion.div>
            <motion.h2 initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.1
          }} className="text-2xl md:text-3xl lg:text-[40px] font-medium text-foreground leading-tight">
              Une électricité plus sûre,{" "}
              <br />
              au quotidien
            </motion.h2>
          </div>
        <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          delay: 0.2
        }} className="flex items-end justify-start lg:justify-end">
            <p className="text-base font-light text-muted-foreground max-w-lg">
              SCAFME vous aide à passer d'une installation électrique subie à une installation protégée et maîtrisée, pour votre sécurité comme pour la continuité de votre activité.
            </p>
          </motion.div>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 bg-[#F7F8F7] p-2 rounded-[24px]">
          {benefits.map((benefit, index) => <motion.div key={index} initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          delay: index * 0.05
        }} className="bg-background rounded-[20px] pt-5 px-5 pb-10 hover:shadow-lg transition-all" style={{
          boxShadow: '0px 1px 4px rgba(12, 12, 13, 0.1), 0px 1px 4px rgba(12, 12, 13, 0.05)'
        }}>
              <ProgressIndicator filled={benefit.filled} />
              <h3 className="text-[18px] font-semibold text-foreground mb-2 leading-tight">
                {benefit.title}
              </h3>
              <p className="text-[15px] text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>)}
        </div>
      </div>
    </section>;
};
export default BenefitsSection;