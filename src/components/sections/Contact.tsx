import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";
import { config } from "@/config";

export function Contact() {
    const { contact } = config.dynamicContent;

    return (
        <section id="contact" className="relative py-32 bg-[#00152e]">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Info */}
                    <div>
                        <h2 className="text-5xl font-display text-white mb-12">
                            Contacto <span className="text-[#C5A028]">Directo</span>
                        </h2>

                        <div className="space-y-8 mb-16">
                            <div className="flex items-start gap-4">
                                <MapPin className="w-6 h-6 text-[#C5A028] mt-1" />
                                <div>
                                    <h4 className="text-white font-sans uppercase tracking-widest text-sm mb-2">Ubicación</h4>
                                    <p className="text-zinc-400">{contact.address}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Phone className="w-6 h-6 text-[#C5A028] mt-1" />
                                <div>
                                    <h4 className="text-white font-sans uppercase tracking-widest text-sm mb-2">Teléfonos</h4>
                                    {contact.phones.map((phone, i) => (
                                        <p key={i} className="text-zinc-400">{phone}</p>
                                    ))}
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Mail className="w-6 h-6 text-[#C5A028] mt-1" />
                                <div>
                                    <h4 className="text-white font-sans uppercase tracking-widest text-sm mb-2">Email</h4>
                                    <p className="text-zinc-400">{contact.email}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map Visual */}
                    <div className="h-[500px] w-full bg-zinc-900 relative overflow-hidden border border-white/10">
                         <iframe 
                            src={contact.mapLink.replace("search/?api=1&query=", "maps/embed?pb=!1m18!1m12!1m3!1d120638.0626332442!2d-104.670267!3d24.027720!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDAxJzM5LjgiTiAxMDTCsDQwJzEzLjAiVw!5e0!3m2!1ses-419!2smx!4v1707925000000!5m2!1ses-419!2smx")}
                            width="100%" 
                            height="100%" 
                            style={{ border: 0 }} 
                            allowFullScreen 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}