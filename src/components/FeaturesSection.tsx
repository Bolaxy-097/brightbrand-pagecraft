import { motion } from "framer-motion";
import { ColorsIcon, AiSecurity01Icon, Layers01Icon } from "hugeicons-react";
import looper1 from "@/assets/looper-1.svg";
import looper2 from "@/assets/looper-2.png";
import looper3 from "@/assets/looper-3.png";
const features = [{
  icon: ColorsIcon,
  title: "Protection intégrée",
  description: "Vos circuits et vos équipements sont protégés contre les surtensions et les défauts électriques.",
  meshType: "spiral"
}, {
  icon: AiSecurity01Icon,
  title: "Contrôle intelligent",
  description: "Une logette connectée qui vous donne de la visibilité sur votre installation, à tout moment.",
  meshType: "wave"
}, {
  icon: Layers01Icon,
  title: "Adaptée à votre site",
  description: "Une solution dimensionnée selon votre bâtiment, votre activité et vos besoins en énergie.",
  meshType: "flow"
}];

// Decorative mesh SVG components
const SpiralMesh = () => <img src={looper1} alt="" className="w-full h-full object-cover" />;
const WaveMesh = () => <img src={looper2} alt="" className="w-full h-full object-cover" />;
const FlowMesh = () => <img src={looper3} alt="" className="w-full h-full object-cover" />;
const meshComponents = {
  spiral: SpiralMesh,
  wave: WaveMesh,
  flow: FlowMesh
};
const FeaturesSection = () => {
  return <section id="about" className="py-12 md:py-20 bg-background">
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
                // Notre solution //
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
              Conçue pour protéger.{" "}
              <br />
              Pensée pour piloter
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
            <p className="text-[#59605A] max-w-lg">
              La logette électrique intelligente SCAFME regroupe la protection et le suivi de votre installation dans un seul équipement. Vous sécurisez votre alimentation et gardez le contrôle, sur place comme à distance.
            </p>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {features.map((feature, index) => {
          const MeshComponent = meshComponents[feature.meshType as keyof typeof meshComponents];
          return <motion.div key={index} initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: index * 0.1
          }} className="bg-[#F6F8F7] border-[#E8E8E8] rounded-2xl overflow-hidden flex flex-col border-0">
                <div className="m-2 p-5 bg-[#FFFFFF] rounded-xl shadow-[0_1px_4px_rgba(12,12,13,0.1),0_1px_4px_rgba(12,12,13,0.05)] flex flex-col gap-2 relative z-10">
                  <div className="w-12 h-12 bg-[#EFF1EF] rounded-xl flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-[#6B7280]" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-semibold text-[#1F2420]">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
                <div className="h-40 -mt-2 overflow-hidden">
                  <MeshComponent />
                </div>
              </motion.div>;
        })}
        </div>
      </div>
    </section>;
};
export default FeaturesSection;