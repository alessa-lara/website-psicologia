const Services = () => {
    const servicos = [
        {
            titulo: "Psicoterapia Individual",
            descricao:
                "Atendimento voltado para adultos, oferecendo um espaço de escuta e acolhimento para tratar ansiedade, depressão e conflitos internos. Atendimento presencial em Passo Fundo - RS.",
            imagem: "/mulher-janela.jpg",
            link: "#",
        },
        {
            titulo: "Relacionamentos",
            descricao:
                "Trabalho focado nos vínculos e relações, ajudando a lidar com conflitos emocionais, luto e questões de autoestima.",
            imagem: "/maos.jpg",
            link: "#",
        },
        {
            titulo: "Atendimento Online",
            descricao:
                "Acolhimento profissional no conforto da sua casa, com a mesma qualidade e ética do atendimento presencial.",
            imagem: "/notebook-caderno.jpg", // ajuste a extensão se necessário
            link: "#",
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
                            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full"
                        >
                            <img
                                src={servico.imagem}
                                alt={servico.titulo}
                                className="w-full h-56 object-cover"
                            />
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold text-gray-900 mb-3">
                                    {servico.titulo}
                                </h3>
                                <p className="text-gray-600 leading-relaxed mb-4 flex-grow">
                                    {servico.descricao}
                                </p>
                                <a
                                    href={servico.link}
                                    className="inline-flex items-center text-primary font-semibold hover:underline mt-auto"
                                >
                                    Saiba mais
                                    <svg
                                        className="w-4 h-4 ml-1"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 5l7 7-7 7"
                                        />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
