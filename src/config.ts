export const config = {
    // Unique Client ID for this Landing Page
    landingClientId: "34b7e0d5-2b43-4874-a70a-b7406b1d420e",
    // Supabase Configuration
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },
    // External Links
    bookingUrl: "#contact",
    paymentLink: "#",
    googleMapsReviewUrl: "https://www.google.com/maps/search/?api=1&query=Florida+1144,+Zona+Centro,+34000+Durango,+Dgo.,+México",

    // Analytics Webhook Configuration
    analytics: {
        webhookUrl: import.meta.env.VITE_SPEED_WEBHOOK || "",
    },

    // Dynamic Content (Architecture of Persuasion)
    dynamicContent: {
        city: "Durango",
        localAnchor: "Zona Centro",
        stats: {
            casesWon: 850,
            experienceYears: 15,
            recoveredAmount: "50" // In millions
        },
        specialization: {
            title: "Alcalá y Asociados",
            pain: "Incertidumbre Legal",
            ego: "Su Tranquilidad",
            hook: "El Brazo Fuerte de la Ley"
        },
        features: [
            {
                title: "Derecho Civil",
                description: "Protección de patrimonio y resolución de conflictos entre particulares."
            },
            {
                title: "Derecho Mercantil",
                description: "Asesoría corporativa y recuperación de cartera vencida."
            },
            {
                title: "Derecho Penal",
                description: "Defensa técnica especializada y representación en juicios orales."
            },
            {
                title: "Derecho Laboral",
                description: "Conciliación y litigio en relaciones obrero-patronales."
            },
            {
                title: "Atención Bilingüe",
                description: "English Spoken services for international clients."
            }
        ],
        contact: {
            address: "Florida 1144, Zona Centro, 34000 Durango, Dgo., México",
            phones: ["618-811-3278", "618-812-9061"],
            email: "alcalaasociados@hotmail.com",
            mapLink: "https://www.google.com/maps/search/?api=1&query=Florida+1144,+Zona+Centro,+34000+Durango,+Dgo.,+México"
        }
    },

    // Real Testimonials Data
    testimonials: [
        {
            name: "Ana Alcalá",
            role: "Cliente Verificado",
            text: "Buen trato y muy profesionales. Excelente servicio, prontas soluciones, altamente recomendado.",
            tags: ["Profesionalismo", "Soluciones Rápidas"]
        },
        {
            name: "Marco A Ramirez Torres",
            role: "Cliente Verificado",
            text: "Muy profesionales, atención personalizada en todo momento.",
            tags: ["Atención Personalizada"]
        }
    ],

    // Bot Configuration
    botConfig: {
        positionBottom: "90px",
        hookMessages: [
            "¿Necesitas ayuda legal?",
            "English Spoken Here",
            "Consulta gratuita aquí"
        ]
    }
};