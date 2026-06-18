// ============================================
// Data Module - Replace with API calls
// ============================================

const AppData = {
    // Portfolio / Recent Work
    // Replace with your API endpoint
    portfolio: [
        {
            id: 1,
            title: {
                en: "Custom Kitchen Island",
                es: "Isla de Cocina a Medida"
            },
            description: {
                en: "Solid oak island with storage and seating for four",
                es: "Isla de roble macizo con almacenaje y asientos para cuatro"
            },
            image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop",
            category: "kitchen",
            tag: {
                en: "Kitchen",
                es: "Cocina"
            }
        },
        {
            id: 2,
            title: {
                en: "Floating Bathroom Vanity",
                es: "Mueble de Baño Flotante"
            },
            description: {
                en: "Walnut vanity with soft-close drawers",
                es: "Tocador de nogal con cajones de cierre suave"
            },
            image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=600&h=400&fit=crop",
            category: "bathroom",
            tag: {
                en: "Bathroom",
                es: "Baño"
            }
        },
        {
            id: 3,
            title: {
                en: "Living Room Built-in Shelving",
                es: "Estantería Empotrada de Sala"
            },
            description: {
                en: "Floor-to-ceiling bookshelves with integrated lighting",
                es: "Librería de suelo a techo con iluminación integrada"
            },
            image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&h=400&fit=crop",
            category: "living",
            tag: {
                en: "Living Room",
                es: "Sala"
            }
        },
        {
            id: 4,
            title: {
                en: "Custom Entryway Bench",
                es: "Banco de Recibidor Personalizado"
            },
            description: {
                en: "Oak bench with storage cubbies and coat hooks",
                es: "Banco de roble con compartimentos y ganchos para abrigos"
            },
            image: "https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=600&h=400&fit=crop",
            category: "custom",
            tag: {
                en: "Custom",
                es: "Personalizado"
            }
        },
        {
            id: 5,
            title: {
                en: "Modern Kitchen Cabinets",
                es: "Armarios de Cocina Modernos"
            },
            description: {
                en: "Shaker-style maple cabinets with quartz countertops",
                es: "Armarios de arce estilo Shaker con encimeras de cuarzo"
            },
            image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=600&h=400&fit=crop",
            category: "kitchen",
            tag: {
                en: "Kitchen",
                es: "Cocina"
            }
        },
        {
            id: 6,
            title: {
                en: "Entertainment Center",
                es: "Centro de Entretenimiento"
            },
            description: {
                en: "Custom TV wall unit with hidden storage",
                es: "Mueble de TV a medida con almacenamiento oculto"
            },
            image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&h=400&fit=crop",
            category: "living",
            tag: {
                en: "Living Room",
                es: "Sala"
            }
        }
    ],

    // Testimonials
    // Replace with your API endpoint
    testimonials: [
        {
            id: 1,
            stars: 5,
            text: {
                en: "Iván built our kitchen cabinets and they exceeded all expectations. The craftsmanship is outstanding, and he was professional throughout the entire process. Highly recommend!",
                es: "Iván construyó los armarios de nuestra cocina y superaron todas las expectativas. La artesanía es excepcional y fue profesional durante todo el proceso. ¡Muy recomendado!"
            },
            author: "Maria & David G.",
            location: "Lakeland, FL"
        },
        {
            id: 2,
            stars: 5,
            text: {
                en: "We had a tricky space in our living room and Iván designed the perfect built-in shelving unit. It looks like it was always part of the house. Amazing attention to detail.",
                es: "Teníamos un espacio complicado en la sala e Iván diseñó la estantería empotrada perfecta. Parece que siempre fue parte de la casa. Increíble atención al detalle."
            },
            author: "Carlos R.",
            location: "Lakeland, FL"
        },
        {
            id: 3,
            stars: 5,
            text: {
                en: "Repaired our antique dining table and it looks brand new. You can't even tell where the damage was. True master of his craft.",
                es: "Reparó nuestra mesa de comedor antigua y parece nueva. Ni siquiera se nota dónde estaba el daño. Un verdadero maestro de su oficio."
            },
            author: "Linda & Tom H.",
            location: "Winter Haven, FL"
        },
        {
            id: 4,
            stars: 5,
            text: {
                en: "The custom vanity he built for our bathroom is a showstopper. Everyone who visits comments on it. Fair pricing and excellent communication.",
                es: "El tocador personalizado que construyó para nuestro baño es espectacular. Todos los que nos visitan lo comentan. Precio justo y excelente comunicación."
            },
            author: "Patricia M.",
            location: "Lakeland, FL"
        }
    ],

    // FAQ Data
    faq: [
        {
            question: {
                en: "What areas do you serve?",
                es: "¿Qué áreas atiende?"
            },
            answer: {
                en: "I'm based in Lakeland, FL, and serve the entire Polk County area including Winter Haven, Bartow, Auburndale, and surrounding communities within a 50-mile radius.",
                es: "Estoy ubicado en Lakeland, FL, y atiendo todo el condado de Polk, incluyendo Winter Haven, Bartow, Auburndale y comunidades cercanas en un radio de 50 millas."
            }
        },
        {
            question: {
                en: "How long does a typical project take?",
                es: "¿Cuánto tiempo toma un proyecto típico?"
            },
            answer: {
                en: "Timeline varies by scope. Small repairs: 1 day. Custom furniture: 2-4 weeks. Full kitchen renovation: 4-8 weeks. I provide a clear timeline during consultation.",
                es: "El tiempo varía según el alcance. Reparaciones pequeñas: 1 día. Muebles personalizados: 2-4 semanas. Renovación completa de cocina: 4-8 semanas. Proporciono un cronograma claro durante la consulta."
            }
        },
        {
            question: {
                en: "Do you offer free estimates?",
                es: "¿Ofrece presupuestos gratuitos?"
            },
            answer: {
                en: "Yes! I provide free, no-obligation in-home estimates. I'll take measurements, discuss materials, and give you a detailed written quote.",
                es: "¡Sí! Proporciono presupuestos gratuitos sin compromiso en su hogar. Tomaré medidas, discutiré materiales y le daré una cotización detallada por escrito."
            }
        },
        {
            question: {
                en: "What types of wood do you work with?",
                es: "¿Con qué tipos de madera trabaja?"
            },
            answer: {
                en: "I work with oak, maple, walnut, cherry, mahogany, and ash hardwoods. I also use quality plywoods when appropriate. We select the best material for your project.",
                es: "Trabajo con maderas duras como roble, arce, nogal, cerezo, caoba y fresno. También uso madera contrachapada de calidad cuando es apropiado. Seleccionamos el mejor material para su proyecto."
            }
        },
        {
            question: {
                en: "Are you licensed and insured?",
                es: "¿Tiene licencia y seguro?"
            },
            answer: {
                en: "Absolutely. I carry full liability insurance and all necessary Florida licenses. Your home and project are fully protected.",
                es: "Absolutamente. Tengo seguro de responsabilidad civil completo y todas las licencias necesarias de Florida. Su hogar y proyecto están completamente protegidos."
            }
        }
    ]
};

// Export for use in script.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AppData;
}