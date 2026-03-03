import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { UserProvider, useUser } from "@/context/UserContext";

import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { config } from "@/config";
import { StickyCallBar } from "@/components/features/StickyCallBar";
import LexFlowWidget from "@/components/LexFlowWidget";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useMemo } from "react";

function ChatbotManager() {
    const { name, email, clientId } = useUser();

    const query = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : "");

    const metadata = useMemo(() => ({
        clientId,
        source: query.get("utm_source") || "direct",
        medium: query.get("utm_medium") || "organic",
        campaign: query.get("utm_campaign") || "none",
        user_name: name || undefined,
        user_email: email || undefined,
        origin: "landing_page",
        ...config.botConfig // Pass bot config for positioning if engine supports it
    }), [clientId, name, email]);

    return (
        <LexFlowWidget
            botId={config.landingClientId}
            metadata={metadata}
            supabaseUrl={config.supabase.url}
            supabaseKey={config.supabase.anonKey}
        />
    );
  }

function App() {
    return (
        <UserProvider>
            <Router>
                <div className="relative min-h-screen bg-[var(--color-background)] overflow-x-hidden">
                    <div className="noise-bg" />
                    <Navbar />
                    <Routes>
                        <Route path="/" element={<Home />} />
                    </Routes>
                    <Footer />
                    <ChatbotManager />
                    <StickyCallBar />
                    <div className="fixed top-4 right-4 z-50">
                        <ThemeToggle />
                    </div>
                </div>
            </Router>
        </UserProvider>
    );
}

export default App;