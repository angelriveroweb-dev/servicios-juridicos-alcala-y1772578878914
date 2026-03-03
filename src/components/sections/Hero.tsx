import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/config";
import { TextReveal } from "@/components/ui/TextReveal";

export function Hero() {
    const { dynamicContent } = config;
    const { specialization, city } = dynamicContent;

    return (
        <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-[var(--color-background)]">
            {/* Background Image with Enhanced Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"
                    alt="Legal Authority"
                    className="w-full h-full object-cover opacity-20 grayscale mix-blend-overlay"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#002147] via-[#002147]/95 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002147] via-transparent to-transparent" />
            </div>

            <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-12 xl:col-span-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        className="mb-8"
                    >
                        {/* Authority Badge */}
                        <div className="flex items-center gap-4 mb-10 overflow-hidden">
                            <div className="h-[1px] w-12 bg-[#C5A028]"></div>
                            <p className="text-[#C5A028] font-sans text-xs tracking-[0.4em] uppercase font-bold active-badge whitespace-nowrap">
                                Servicios Jurídicos en {city}
                            </p>
                        </div>

                        <div className="font-display font-medium leading-none mb-10">
                            <h1 className="flex flex-col gap-2">
                                <TextReveal className="text-white text-5xl md:text-[80px] lg:text-[100px] tracking-tighter uppercase font-bold">
                                    {specialization.hook}
                                </TextReveal>
                                <span className="block text-[#C5A028] text-3xl md:text-6xl tracking-tighter uppercase font-bold mt-4">
                                    {specialization.title}
                                </span>
                            </h1>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="max-w-2xl mb-12"
                    >
                        <p className="text-xl md:text-2xl text-zinc-300 font-sans font-light leading-relaxed border-l-2 border-[#C5A028]/30 pl-8">
                            Justicia, ética y profesionalismo en {city}. Representación jurídica multidisciplinaria y bilingüe.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-8 items-start sm:items-center"
                    >
                        <Button
                            size="lg"
                            className="bg-gradient-to-r from-[#C5A028] to-[#9e8020] text-black hover:brightness-110 rounded-none px-12 py-8 text-sm tracking-widest uppercase font-bold shadow-[0_20px_40px_-15px_rgba(197,160,40,0.3)] group transition-all duration-500"
                            onClick={() => window.location.href = '#contact'}
                        >
                            Consulta Legal
                            <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                        </Button>

                        <div className="flex items-center gap-2 text-[10px] text-[#C5A028] uppercase tracking-widest font-bold">
                            <MapPin size={12} />
                            <span>{dynamicContent.contact.address}</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}