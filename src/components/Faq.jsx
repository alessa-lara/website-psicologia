import { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

const Faq = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const perguntas = [
        {
            pergunta: "Como funciona uma primeira sessão na Psicanálise?",
            resposta:
                "A primeira sessão é um momento de acolhimento e escuta inicial, onde conversamos sobre sua demanda, seus objetivos e esclarecemos como funciona o processo psicanalítico. É também uma oportunidade para você sentir se há identificação com minha forma de trabalhar. Sem compromisso, você pode tirar todas as suas dúvidas.",
        },
        {
            pergunta: "O que diferencia a Psicanálise de outras abordagens?",
            resposta:
                "A Psicanálise foca no inconsciente, nos conflitos internos, nos padrões repetitivos e na história de vida do sujeito. Em vez de oferecer técnicas rápidas ou receitas de comportamento, busca uma transformação mais profunda através da fala livre e da interpretação, permitindo que o paciente se compreenda e ressignifique suas experiências.",
        },
        {
            pergunta: "Qual a duração de cada sessão?",
            resposta:
                "As sessões têm duração aproximada de 45 a 50 minutos, podendo variar conforme a abordagem e a necessidade clínica. O combinado é sempre alinhado em conjunto, respeitando o tempo de cada paciente.",
        },
        {
            pergunta: "Aceita convênio médico?",
            resposta:
                "No momento não atendo por convênios médicos. Ofereço atendimento particular com valores acessíveis e também possuo opções de valor social para quem comprovar necessidade. Entre em contato para mais informações sobre valores e formas de pagamento.",
        },
        {
            pergunta: "A Psicanálise funciona também na modalidade online?",
            resposta:
                "Sim, o atendimento online é realizado com toda a qualidade e ética do presencial, através de chamada de vídeo (Google Meet ou outra plataforma segura). Atendo pacientes de diversas cidades e estados, garantindo sigilo e acolhimento.",
        },
    ];

    const toggleAccordion = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-16 md:py-24 bg-gray-50">
            <div className="max-w-6xl mx-auto px-4 md:px-8">
                {/* Cabeçalho */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <h3 className="text-primary font-semibold tracking-wide text-sm uppercase mb-2">
                        DÚVIDAS FREQUENTES
                    </h3>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Perguntas & Respostas
                    </h2>
                </div>

                {/* Accordion */}
                <div className="space-y-4">
                    {perguntas.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl shadow-sm overflow-hidden"
                        >
                            {/* Pergunta (botão que abre/fecha) */}
                            <button
                                onClick={() => toggleAccordion(index)}
                                className="w-full flex justify-between items-center p-5 text-left font-semibold text-gray-800 hover:bg-gray-50 transition"
                            >
                                <span className="text-lg">{item.pergunta}</span>
                                {openIndex === index ? (
                                    <FaChevronUp className="text-primary text-xl flex-shrink-0 ml-4" />
                                ) : (
                                    <FaChevronDown className="text-primary text-xl flex-shrink-0 ml-4" />
                                )}
                            </button>

                            {/* Resposta (dropdown) */}
                            <div
                                className={`transition-all duration-300 ease-in-out ${openIndex === index
                                    ? 'max-h-96 opacity-100 pb-5 px-5'
                                    : 'max-h-0 opacity-0 pb-0 px-5'
                                    } overflow-hidden`}
                            >
                                <p className="text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                                    {item.resposta}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Faq;
