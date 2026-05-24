const Services = () => {
    const servicos = [
        {
            titulo: "Psicoterapia Individual",
            descricao:
                "Um espaço de escuta e acolhimento para adultos que desejam compreender melhor suas emoções,\
                enfrentar conflitos internos e lidar com questões como ansiedade, angústia, insegurança e\
                sofrimento emocional.\
                \n\nAtendimento presencial em Passo Fundo – RS.",
            imagem: "/mulher-janela.jpg",
        },
        {
            titulo: "Relacionamentos",
            descricao:
                "Atendimento voltado para dificuldades nos vínculos afetivos, conflitos emocionais,\
                autoestima, términos, dependência emocional e padrões que se repetem nas relações.",
            imagem: "/maos.jpg",
        },
        {
            titulo: "Atendimento Online",
            descricao:
                "Acompanhamento psicológico com acolhimento, ética e profundidade, no conforto da sua casa.\
                Uma alternativa prática e segura para quem busca cuidado emocional à distância.",
            imagem: "/notebook-caderno.jpg",
        },
    ];

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
                {/* Cabeçalho */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <h3 className="text-primary font-semibold tracking-wide text-sm uppercase mb-2">
                        ÁREAS DE ATUAÇÃO
                    </h3>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Como posso te ajudar
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Ofereço diferentes modalidades de atendimento para me adequar às suas
                        necessidades e momento de vida.
                    </p>
                </div>

                {/* Cards lado a lado */}
                <div className="grid md:grid-cols-3 gap-8">
                    {servicos.map((servico, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                        >
                            {/* BUG: a imagem tem um flicker depois do hover */}
                            <img
                                src={servico.imagem}
                                alt={servico.titulo}
                                className="w-full h-56 object-cover"
                            />
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-3">
                                    {servico.titulo}
                                </h3>
                                <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                                    {servico.descricao}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* botao de agendamento */}
                <div className="text-center mt-12 md:mt-16">
                    <a
                        href="#contato"
                        className="inline-block bg-primary hover:bg-primary/90 text-white font-semibold
                            px-10 py-5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-lg"
                    >
                        Agendar primeira sessão
                    </a>
                </div>

            </div>
        </section>
    );
};

export default Services;
