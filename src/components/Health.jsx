// components/Recognize.jsx
import React from 'react';
import {
    Brain,
    Heart,
    CloudRain,
    RefreshCw,
    Battery,
    Moon,
} from 'lucide-react';

const Health = () => {
    const sintomas = [
        {
            texto: "Ansiedade constante e pensamentos que não desaceleram",
            icone: Brain,
        },
        {
            texto: "Dificuldade em se relacionar ou expressar o que sente",
            icone: Heart,
        },
        {
            texto: "Sensação de sobrecarga emocional ou vazio interno",
            icone: CloudRain,
        },
        {
            texto: "Conflitos que parecem se repetir na vida afetiva",
            icone: RefreshCw,
        },
        {
            texto: "Cansaço emocional mesmo quando tudo parece “normal”",
            icone: Battery,
        },
        {
            texto: "Momentos de insegurança, tristeza ou sofrimento silencioso",
            icone: Moon,
        },
    ];

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
                {/* Título principal */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Talvez você esteja vivendo algo assim…
                    </h2>
                    <div className="w-16 h-1 bg-primary mx-auto rounded-full mt-2"></div>
                </div>

                {/* Lista de sintomas com ícones */}
                <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-12">
                    {sintomas.map((sintoma, index) => {
                        const Icone = sintoma.icone;
                        return (
                            <div key={index} className="flex items-start gap-3">
                                <Icone className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                                <p className="text-gray-700 text-lg">{sintoma.texto}</p>
                            </div>
                        );
                    })}
                </div>

                {/* Mensagem de acolhimento + botão WhatsApp */}
                <div className="text-center max-w-2xl mx-auto">
                    <p className="text-gray-800 text-lg md:text-xl leading-relaxed mb-8">
                        A psicoterapia pode ajudar você a compreender essas experiências com mais clareza,
                        acolhimento e profundidade.
                    </p>
                    <a
                        href="#contato"
                        className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-lg"
                    >
                        Quero conversar pelo WhatsApp
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Health;
