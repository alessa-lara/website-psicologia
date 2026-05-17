const About = () => {
    return (
        <section className="bg-gray-50 py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
                <div className="grid md:grid-cols-2 gap-12 items-start">
                    {/* Coluna esquerda: imagem com CRP que transborda */}
                    <div className="relative flex justify-center">
                        <div className="relative inline-block rounded-2xl shadow-lg bg-white">
                            <img
                                src="/foto.jpg"
                                alt="Leonardo Fernando dos Santos"
                                className="w-full h-auto object-cover rounded-2xl"
                            />
                            {/* CRP posicionado para fora da imagem */}
                            <div className="absolute -bottom-4 -right-4 bg-primary text-white px-5 py-3 rounded-xl text-lg md:text-xl font-bold shadow-lg z-10 whitespace-nowrap">
                                CRP 07/42370
                            </div>
                        </div>
                    </div>

                    {/* Coluna direita: título e conteúdo */}
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                            Quem sou
                        </h2>
                        <div className="space-y-4 text-gray-700 text-base md:text-lg leading-relaxed mb-6">
                            <p>
                                Olá, sou <strong className="text-gray-900">Leonardo Fernando dos Santos</strong>.
                                Sou psicólogo clínico, com formação em Psicologia e especialização em Psicanálise.
                                Atendo presencialmente em <strong className="text-gray-900">Passo Fundo - RS</strong>.
                            </p>
                            <p>
                                Realizo atendimentos voltados para adultos, oferecendo um espaço de escuta,
                                acolhimento e reflexão, com foco no sofrimento psíquico, nos vínculos, na ansiedade,
                                nas relações e nos conflitos emocionais.
                            </p>
                            <p>
                                Acredito que através da fala e da escuta qualificada, é possível ressignificar
                                experiências e encontrar novos caminhos para lidar com o sofrimento.
                            </p>
                        </div>

                        <ul className="space-y-3 text-gray-800">
                            <li className="flex items-center gap-2">
                                <span className="text-primary text-xl">✓</span> Especialização em Psicanálise
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-primary text-xl">✓</span> Atendimento Presencial e Online
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-primary text-xl">✓</span> Foco em Adultos e Relacionamentos
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
