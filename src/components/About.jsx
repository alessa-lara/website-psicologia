import { CircleCheck } from 'lucide-react';

const About = () => {
    return (
        <section className="bg-gray-50 py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
                <div className="grid md:grid-cols-2 gap-12 items-start">
                    {/* Coluna esquerda: imagem com CRP que transborda */}
                    <div className="relative flex justify-center">
                        <div className="shadow-lg rounded-2xl overflow-visible relative inline-block bg-white">
                            <img
                                src="/foto.jpg"
                                alt="Leonardo Fernando dos Santos"
                                className="shadow-lg rounded-2xl w-full h-auto object-cover"
                            />
                            <div className="absolute -bottom-10 -right-10 bg-secondary p-6 rounded-tr-3xl rounded-bl-3xl shadow-lg hidden md:block">
                                <p className="font-serif text-2xl md:text-3xl font-bold text-secondary_fg">
                                    CRP 07/42370
                                </p>
                                <p className="text-sm uppercase tracking-wider font-medium text-secondary-foreground/80">
                                    Psicólogo Clínico
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Coluna direita: título e conteúdo */}
                    <div className="flex flex-col justify-center h-full">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                            Quem sou
                        </h2>
                        <div className="space-y-4 text-gray-700 text-base md:text-lg leading-relaxed mb-6">
                            <p>
                                Olá, sou <strong className="text-gray-900">Leonardo Fernando dos Santos</strong>,
                                psicólogo clínico com especialização em
                                <strong className="text-gray-900">Psicanálise</strong>.
                            </p>

                            <p>
                                Atendo adultos que enfrentam ansiedade, conflitos emocionais,
                                dificuldades nos relacionamentos e momentos de sofrimento psíquico,
                                oferecendo um espaço de escuta, acolhimento e reflexão.
                            </p>

                            <p>
                                Acredito que cada pessoa possui uma história única
                                e que a terapia não deve ser um lugar de distanciamento ou julgamentos, mas sim
                                um espaço seguro para compreender emoções, padrões e experiências que muitas vezes se
                                repetem silenciosamente ao longo da vida.
                            </p>

                            <p>
                                Meu trabalho é construído através de uma escuta atenta, intervenções cuidadosas e
                                uma relação terapêutica humana, respeitando o tempo e a singularidade de cada paciente.
                            </p>

                            <p>
                                Atendimento presencial em Passo Fundo – RS e também online.
                            </p>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
