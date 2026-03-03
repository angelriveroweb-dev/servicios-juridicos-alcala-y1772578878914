import { config } from "@/config";

export function Footer() {
    return (
        <footer className="bg-[#00152e] text-white pt-24 pb-24 md:pb-12 border-t border-white/5 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col items-center justify-center mb-12">
                    <h2 className="text-4xl md:text-6xl font-display font-bold text-[#002b5c] select-none tracking-tighter text-center">
                        ALCALÁ & ASOCIADOS
                    </h2>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-end border-t border-white/10 pt-8">
                    <div className="mb-8 md:mb-0">
                        <p className="text-zinc-500 text-sm font-mono">
                            © {new Date().getFullYear()} Servicios Jurídicos Alcalá y Asociados.
                            <br />
                            Todos los derechos reservados.
                        </p>
                    </div>
                    <div className="flex gap-8">
                        <a href="#" className="text-zinc-500 hover:text-[#C5A028] text-sm uppercase tracking-widest transition-colors">Aviso de Privacidad</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}