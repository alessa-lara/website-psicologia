import { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Feedback = () => {
    const depoimentos = [
        {
            texto:
                "O acompanhamento psicológico tem sido essencial na minha vida, tendo em conta diversos momentos difíceis que eu estava passando. Em meio uma crise emocional e de ansiedade, me vi acolhida e verdadeiramente ouvida desde a primeira sessão. Ter a ajuda do Léo fez toda a diferença para entender e melhorar quem eu sou a cada dia. Sou imensamente grata por todo apoio dele.",
            nome: "Paciente K.",
            profissao: "Psicoterapia",
        },
        {
            texto:
                "Me sinto muito feliz por ter conhecido o Leonardo, além de ser um excelente profissional ele é mt amavel e atencioso, me sinto contemplada na escuta e suas reflexões fazem muito sentido pra mim. É confortável estar com um profissional que sabe exatamente o que faz!",
            nome: "Paciente A.",
            profissao: "Terapia Online",
        },
        {
            texto:
                "A terapia com o Leonardo foi um divisor de águas na minha vida. Aprendi a lidar com minha ansiedade e hoje vivo com muito mais leveza e propósito.",
            nome: "Paciente B.",
            profissao: "Acompanhamento Clínico",
        },
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto-avançar a cada 6 segundos
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % depoimentos.length);
        }, 6000);
        return () => clearInterval(interval);
    }, [depoimentos.length]);

    const prevDepoimento = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + depoimentos.length) % depoimentos.length);
    };

    const nextDepoimento = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % depoimentos.length);
    };

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Coluna esquerda: título e frase */}
                    <div>
                        <h3 className="text-primary font-semibold tracking-wide text-lg uppercase mb-2">
                            HISTÓRIAS DE SUPERAÇÃO
                        </h3>
                        <p className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
                            Ver meus pacientes reencontrando a alegria de viver é a maior recompensa do meu trabalho.
                        </p>
                    </div>

                    {/* Coluna direita: carrossel de depoimentos */}
                    <div className="relative bg-gray-50 rounded-2xl p-6 md:p-8 shadow-lg">
                        <div className="min-h-[280px] flex flex-col ">
                            <p className="text-gray-700 text-lg italic leading-relaxed mb-6">
                                “{depoimentos[currentIndex].texto}”
                            </p>
                            <div className="mt-auto">
                                <p className="font-bold text-gray-900 text-lg">{depoimentos[currentIndex].nome}</p>
                                <p className="text-gray-500">{depoimentos[currentIndex].profissao}</p>
                            </div>
                        </div>

                        {/* Indicadores de página */}
                        <div className="flex justify-center gap-2 mt-6">
                            {depoimentos.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentIndex(idx)}
                                    className={`h-2 rounded-full transition-all ${idx === currentIndex ? 'w-8 bg-primary' : 'w-2 bg-gray-300'
                                        }`}
                                    aria-label={`Ir para depoimento ${idx + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Feedback;
