const Start = () => {
    return (
        <section className="relative overflow-hidden bg-gray-900">
            {/* Vídeo de fundo */}
            <video
                autoPlay
                loop
                muted
                playsInline
                poster="/ambiente.jpg"
                className="absolute top-0 left-0 w-full h-full object-cover z-0"
            >
                <source src="/ambiente.mp4" type="video/mp4" />
            </video>

            {/* Overlay claro para contraste (opcional, ajuste a opacidade) */}
            <div className="absolute top-0 left-0 w-full h-full bg-white/50 z-10"></div>

            {/* Conteúdo principal */}

            <main className="relative z-20 max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-12 md:py-20 text-gray-900">
                <p className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-wider uppercase mb-6 backdrop-blur-sm">
                    Psicologia Clínica &amp; Psicanálise
                </p>

                <h1 className="font-cormorant text-5xl md:text-7xl font-bold leading-[1.1] mb-6">
                    Leonardo Fernando{" "}
                    <span className="text-primary italic">dos Santos</span>
                </h1>

                <p className="text-lg md:text-xl font-medium mb-2">
                    <span>CRP 07/42370</span>
                </p>
                <p className="text-lg md:text-xl font-medium mb-6">
                    <span>
                        Psicólogo Clínico - Especialização em Psicanálise
                    </span>
                </p>

                <p className="text-lg font-bold md:text-xl mb-8 max-w-2xl leading-relaxed">
                    Psicoterapia para Ansiedade, Relacionamentos e Sofrimento Emocional
                </p>

                <div className="space-y-6 text-base md:text-lg leading-relaxed max-w-2xl">
                    <p>
                        Muitas vezes, o sofrimento não aparece de forma clara. Ele surge na ansiedade
                        constante, no cansaço emocional, na dificuldade de se sentir compreendido ou
                        na sensação de estar enfrentando tudo sozinho.
                    </p>
                    <p>
                        A psicoterapia é um espaço para olhar com mais profundidade para aquilo que
                        você está vivendo, com escuta verdadeira, acolhimento e acompanhamento profissional,
                        onde você possa se sentir realmente ouvido, sem julgamentos e no seu próprio tempo.
                    </p>
                    <p className="font-medium">
                        Presencial em Passo Fundo e também online.
                    </p>
                </div>

                <div className="flex flex-wrap gap-4 mt-10">
                    <a
                        href="#contato"
                        className="bg-primary text-white px-6 py-3 rounded-full hover:bg-primary_dark transition font-medium"
                    >
                        Quero iniciar uma conversa
                    </a>
                    <a
                        href="#servicos"
                        className="bg-white text-black px-6 py-3 rounded-full hover:bg-gray-300 hover:text-black transition font-medium"
                    >
                        Conheça os Serviços
                    </a>
                </div>
            </main>
        </section>
    );
};

export default Start;
