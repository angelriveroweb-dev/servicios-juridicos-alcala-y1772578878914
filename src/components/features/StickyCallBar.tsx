import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/config";

export function StickyCallBar() {
    const { phones } = config.dynamicContent.contact;
    const primaryPhone = phones[0];
    // Simple clean for tel link
    const telLink = `tel:${primaryPhone.replace(/[^0-9]/g, '')}`;
    // Assuming WhatsApp is same number for demo, or hardcode if different
    const waLink = `https://wa.me/52${primaryPhone.replace(/[^0-9]/g, '')}`;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#002147] border-t border-[#C5A028]/30 p-3 pb-safe flex gap-3 md:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.4)]">
            <Button
                className="flex-1 bg-green-600 hover:bg-green-700 text-white border-none shadow-lg"
                onClick={() => window.open(waLink, '_blank')}
            >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
            </Button>
            <Button
                className="flex-1 bg-[#C5A028] hover:bg-[#D4AF37] text-black font-bold border-none shadow-lg"
                onClick={() => window.location.href = telLink}
            >
                <Phone className="w-4 h-4 mr-2" />
                Llamar
            </Button>
        </div>
    );
}