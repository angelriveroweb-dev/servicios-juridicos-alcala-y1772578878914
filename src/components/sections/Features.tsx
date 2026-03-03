import { motion } from "framer-motion";
import { config } from "@/config";
import { Scale, Briefcase, Gavel, Users, Languages } from "lucide-react";

const icons = [Scale, Briefcase, Gavel, Users, Languages];

export function Features() {
    const { features } = config.dynamicContent;

    return (
        <section id="features" className="py-32 bg-[#001a38] border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20">
                    <div className="max-w-2xl">
                        <p className="text-[#C5A028] font-sans text-xs tracking-[0.3em] uppercase mb-4 font-bold">
                            Nuestra Experiencia
                        </p>
                        <h2 className="text-4xl md:text-6xl font-display text-white leading-tight">
                            Áreas de <span className="text-[#C5A028] italic">Práctica</span>
                        </h2>
                        <p className="text-zinc-400 mt-4 text-lg">Soluciones Integrales para sus necesidades legales.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => {
                        const Icon = icons[index % icons.length];
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative p-8 bg-[#002147] border border-white/5 hover:border-[#C5A028]/50 transition-all duration-500"
                            >
                                <div className="w-12 h-12 bg-[#C5A028]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#C5A028] transition-colors duration-500">
                                    <Icon className="text-[#C5A028] group-hover:text-black w-6 h-6" />
                                </div>

                                <h3 className="text-2xl font-display text-white mb-4 group-hover:text-[#C5A028] transition-colors">
                                    {feature.title}
                                </h3>

                                <p className="text-zinc-400 font-sans font-light text-base leading-relaxed">
                                    {feature.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}