import { FaRegHeart, FaSearch, FaBrain } from 'react-icons/fa';

const BemEstar = () => {
    const cards = [
        {
            titulo: "Escuta de Si Mesmo",
            descricao:
                "Aprender a escutar o que você diz — e o que não diz — é um passo essencial para compreender seus próprios movimentos internos. Pequenas repetições do dia a dia podem revelar muito sobre sua história e seus conflitos.",
            icone: <FaRegHeart />,
        },
        {
            titulo: "Reconheça Seus Padrões",
            descricao:
                "Muitas situações que parecem “coincidência” são, na verdade, repetições inconscientes. Notar esses padrões pode ser o início de uma mudança real, e a análise ajuda a dar sentido a essas repetições.",
            icone: <FaSearch />,
        },
        {
            titulo: "Permita-se Sentir",
            descricao:
                "Sentimentos não são erros a serem corrigidos, mas sinais importantes do que está acontecendo dentro de você. Em vez de tentar “controlar” emoções, a Psicanálise convida a compreendê-las e dar espaço para que possam ser elaboradas.",
            icone: <FaBrain />,
        },
    ];

    return (
        <section className="py-16 md:py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
                {/* Cabeçalho */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <h3 className="text-primary font-semibold tracking-wide text-sm uppercase mb-2">
                        PILARES DO EQUILÍBRIO
                    </h3>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Dicas de Bem-estar
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Pequenas práticas diárias que podem transformar sua qualidade de vida e saúde mental.
                    </p>
                </div>

                {/* Cards lado a lado */}
                <div className="grid md:grid-cols-3 gap-8">
                    {cards.map((card, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center"
                        >
                            {/* Ícone com borda redonda e fundo suave */}
                            <div className="bg-gray-100 rounded-full p-4 mb-5 text-primary text-4xl">
                                {card.icone}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                {card.titulo}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                {card.descricao}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BemEstar;
