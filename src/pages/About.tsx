import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ColorsIcon, AiSecurity01Icon, Layers01Icon } from "hugeicons-react";
import heroRings from "@/assets/hero-rings.jpg";
import glassSphere from "@/assets/about-glass-sphere.jpg";
import commitmentImage from "@/assets/about-commitment.jpg";
const About = () => {
  const beliefs = [{
    icon: ColorsIcon,
    title: "La sécurité d'abord",
    description: "Une installation électrique doit protéger les personnes et les biens avant tout."
  }, {
    icon: AiSecurity01Icon,
    title: "Le contrôle entre vos mains",
    description: "Vous devez pouvoir savoir ce qui se passe sur votre installation, même à distance."
  }, {
    icon: Layers01Icon,
    title: "Un travail bien fait",
    description: "Une logette n'est fiable que si elle est posée, raccordée et contrôlée avec soin."
  }];
  return <div className="min-h-dvh bg-background">
      <Header />
      <main id="main-content" tabIndex={-1}>
        {/* Hero Section */}
        <section className="pt-32 pb-12 md:pb-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.6
            }}>
                <span className="inline-block mb-6 text-sm text-muted-foreground bg-muted/50 border border-border rounded-full py-[4px] px-[12px] font-light">
                  À propos
                </span>
                <h1 className="text-[32px] sm:text-[40px] md:text-[56px] font-medium text-foreground leading-[1.1] mb-6">
                  Notre mission
                </h1>
                <p className="text-base text-muted-foreground leading-relaxed max-w-lg">
                  Rendre l'électricité plus sûre et plus simple à maîtriser. SCAFME conçoit et installe des logettes électriques intelligentes pour protéger vos installations et vous en donner le contrôle.
                </p>
              </motion.div>
              <motion.div initial={{
              opacity: 0,
              scale: 0.95
            }} animate={{
              opacity: 1,
              scale: 1
            }} transition={{
              duration: 0.8,
              delay: 0.2
            }} className="relative">
                <img alt="" className="w-full rounded-3xl object-cover aspect-[4/3]" src="/lovable-uploads/5d758149-458c-4711-aee9-d704f3406698.png" />
              </motion.div>
            </div>

          </div>
        </section>

        {/* Mission Statement Section */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <motion.div initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.6
            }} viewport={{
              once: true
            }}>
                <h2 className="text-[24px] sm:text-[32px] md:text-[40px] font-medium text-foreground leading-[1.2]">
                  Nous pensons qu'{" "}
                  <span className="text-orange-500">une installation électrique doit rassurer,</span>
                  {" "}pas inquiéter. SCAFME existe pour rendre votre alimentation protégée, visible et maîtrisée.
                </h2>
              </motion.div>
              <motion.div initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.6,
              delay: 0.1
            }} viewport={{
              once: true
            }} className="space-y-6">
                <div>
                  <p className="text-[16px] font-medium mb-4 text-foreground">
                    Du tableau classique à la logette intelligente
                  </p>
                  <p className="text-muted-foreground leading-relaxed">Surtensions, pannes, manque de visibilité : une installation électrique mal protégée coûte cher et inquiète. Nos logettes intelligentes réunissent la protection et le suivi à distance dans un seul équipement, installé par nos techniciens.</p>
                </div>
                
              </motion.div>
            </div>
          </div>
        </section>

        {/* What We Believe Section */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div initial={{
              opacity: 0,
              x: -20
            }} whileInView={{
              opacity: 1,
              x: 0
            }} transition={{
              duration: 0.6
            }} viewport={{
              once: true
            }} className="relative">
                <img alt="" className="w-full rounded-3xl" src="/lovable-uploads/97137d00-d934-4f44-8da3-90d254cbb1d3.png" />
              </motion.div>
              <motion.div initial={{
              opacity: 0,
              x: 20
            }} whileInView={{
              opacity: 1,
              x: 0
            }} transition={{
              duration: 0.6,
              delay: 0.1
            }} viewport={{
              once: true
            }} className="max-w-[600px]">
                <h3 className="text-[24px] sm:text-[28px] md:text-[36px] font-medium text-foreground mb-8">
                  Ce en quoi nous croyons
                </h3>
                <p className="text-muted-foreground mb-10 leading-relaxed">Trois principes guident notre travail, de la conception de nos logettes jusqu'à leur installation chez vous.</p>
                <div className="bg-[#F7F8F7] rounded-[24px] p-2 flex flex-col gap-2">
                  {beliefs.map((belief, index) => <motion.div key={belief.title} initial={{
                  opacity: 0,
                  y: 10
                }} whileInView={{
                  opacity: 1,
                  y: 0
                }} transition={{
                  duration: 0.4,
                  delay: index * 0.1
                }} viewport={{
                  once: true
                }} className="bg-background rounded-[16px] p-5" style={{
                  boxShadow: '0px 1px 4px rgba(12, 12, 13, 0.1), 0px 1px 4px rgba(12, 12, 13, 0.05)'
                }}>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-[#EFF1EF] rounded-xl flex items-center justify-center flex-shrink-0">
                          <belief.icon className="w-5 h-5 text-[#6B7280]" strokeWidth={1.5} />
                        </div>
                        <h4 className="text-[18px] font-medium text-foreground">{belief.title}</h4>
                      </div>
                      <p className="text-[15px] text-muted-foreground leading-relaxed">{belief.description}</p>
                    </motion.div>)}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
          <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6
          }} viewport={{
            once: true
          }} className="max-w-[600px]">
              <h2 className="text-[24px] sm:text-[32px] md:text-[40px] font-medium text-foreground leading-[1.2] mb-4">
                Nous nous engageons à{" "}
                <span className="text-[#f97415]">protéger durablement vos installations</span>
                {" "}— avec du matériel adapté, une pose soignée et un suivi dans le temps.
              </h2>
              <p className="text-muted-foreground mt-6 max-w-[430px]">
                Protection contre les surtensions, suivi à distance et installation fiable : c'est la promesse de chaque logette SCAFME.
              </p>
            </motion.div>

          </div>
        </section>

        {/* Commitment Section */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.6
            }} viewport={{
              once: true
            }}>
                <h3 className="text-[24px] sm:text-[28px] md:text-[36px] font-medium text-foreground mb-4">
                  Notre engagement
                </h3>
                <p className="text-[16px] font-medium mb-6 text-foreground">
                  Une installation fiable, de la pose au suivi
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Nous accompagnons chaque client de l'étude de ses besoins jusqu'à la mise en service de sa logette.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Protection contre les surtensions, suivi à distance et installation fiable : c'est la promesse de chaque logette SCAFME.
                </p>
              </motion.div>
              <motion.div initial={{
              opacity: 0,
              scale: 0.95
            }} whileInView={{
              opacity: 1,
              scale: 1
            }} transition={{
              duration: 0.8,
              delay: 0.2
            }} viewport={{
              once: true
            }} className="relative">
                <img alt="" className="w-full rounded-3xl object-cover aspect-square" src="/lovable-uploads/11793a48-92cb-46ff-90f3-16b017c43dbf.png" />
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>;
};
export default About;