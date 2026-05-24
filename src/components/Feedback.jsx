import { useState, useEffect, useRef } from 'react';
import { Quote } from 'lucide-react'

const Feedback = () => {
    const depoimentos = [
        {
            texto:
                "O acompanhimento psicológico tem sido essencial na minha vida, tendo em conta diversos momentos difíceis que eu estava passando. Em meio uma crise emocional e de ansiedade, me vi acolhida e verdadeiramente ouvida desde a primeira sessão. Ter a ajuda do Léo fez toda a diferença para entender e melhorar quem eu sou a cada dia. Sou imensamente grata por todo apoio dele.",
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
    const [touchStart, setTouchStart] = useState(0);
    const [touchEnd, setTouchEnd] = useState(0);
    const carouselRef = useRef(null);

    // Auto-avançar a cada 6 segundos, mas para se o usuário interagir
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % depoimentos.length);
        }, 6000);
        return () => clearInterval(interval);
    }, [depoimentos.length]);

    const handleSwipe = () => {
        const swipeDistance = touchEnd - touchStart;
        if (Math.abs(swipeDistance) < 50) return; // limiar mínimo
        if (swipeDistance > 0) {
            // swipe direita → depoimento anterior
            prevDepoimento();
        } else {
            // swipe esquerda → próximo depoimento
            nextDepoimento();
        }
    };

    const handleTouchStart = (e) => {
        setTouchStart(e.targetTouches[0].clientX);
    };

    const handleTouchMove = (e) => {
        setTouchEnd(e.targetTouches[0].clientX);
    };

    const handleTouchEnd = () => {
        if (touchStart && touchEnd) handleSwipe();
        setTouchStart(0);
        setTouchEnd(0);
    };

    // Para mouse (drag) – simula swipe
    const [mouseStart, setMouseStart] = useState(0);
    const [mouseEnd, setMouseEnd] = useState(0);
    const [isDragging, setIsDragging] = useState(false);

    const handleMouseDown = (e) => {
        setIsDragging(true);
        setMouseStart(e.clientX);
    };

    const handleMouseMove = (e) => {
        if (!isDragging) return;
        setMouseEnd(e.clientX);
    };

    const handleMouseUp = () => {
        if (isDragging && mouseStart && mouseEnd) {
            const diff = mouseEnd - mouseStart;
            if (Math.abs(diff) > 50) {
                if (diff > 0) prevDepoimento();
                else nextDepoimento();
            }
        }
        setIsDragging(false);
        setMouseStart(0);
        setMouseEnd(0);
    };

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

                    {/* Coluna direita: carrossel de depoimentos com swipe */}
                    <div
                        ref={carouselRef}
                        className="relative bg-gray-50 rounded-2xl p-6 md:p-8 shadow-lg cursor-grab active:cursor-grabbing select-none"
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onMouseUp={handleMouseUp}
                        onMouseLeave={handleMouseUp}
                    >
                        <Quote className="text-primary/20 text-5xl md:text-7xl mb-6" />

                        <div className="min-h-[320px] flex flex-col justify-center">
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
