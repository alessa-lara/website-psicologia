const Start = () => {
    return (
        <main className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
            <p className="text-primary font-semibold tracking-wide mb-4">
                PSICOLOGIA CLÍNICA & PSICANÁLISE
            </p>

            <h1 className="font-cormorant text-5xl md:text-7xl font-bold leading-[1.1] mb-6 text-gray-900">
                Leonardo Fernando{" "}
                <span className="text-primary italic">dos Santos</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-800 font-medium mb-2">
                <span className="font-bold text-gray-900">CRP 07/42370</span>
            </p>
            <p className="text-lg md:text-xl text-gray-800 font-medium mb-6">
                <span className="font-bold text-gray-900">
                    Psicólogo Clínico - Especialização em Psicanálise
                </span>
            </p>

            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl leading-relaxed">
                Psicoterapia para Ansiedade, Relacionamentos e Sofrimento Emocional
            </p>

            <div className="space-y-6 text-gray-700 text-base md:text-lg leading-relaxed max-w-2xl">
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
                <p className="font-medium text-gray-900">
                    Presencial em Passo Fundo e também online.
                </p>
            </div>

            <div className="flex flex-wrap gap-4 mt-10">
                <a
                    href="#contato"
                    className="bg-primary text-white px-6 py-3 rounded-full hover:bg-indigo-700 transition font-medium"
                >
                    Quero iniciar uma conversa
                </a>
                <a
                    href="#servicos"
                    className="border border-primary text-primary px-6 py-3 rounded-full hover:bg-primary hover:text-white transition font-medium"
                >
                    Conheça os Serviços
                </a>
            </div>
        </main>
    );
};

export default Start;
