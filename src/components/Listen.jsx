import React from 'react';

const Listen = () => {
    return (
        <section className="py-16 md:py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Coluna esquerda: texto */}
                    <div className="text-center md:text-left">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                            Mais do que ouvir, <br className="hidden sm:block" />
                            <span className="text-primary">compreender você de verdade</span>
                        </h2>

                        <div className="space-y-5 text-gray-700 text-lg leading-relaxed">
                            <p>
                                Muitas pessoas chegam à terapia com receio de encontrar um atendimento distante ou impessoal.
                            </p>
                            <p>
                                Por isso, meu trabalho é oferecer um espaço onde você se sinta realmente escutado, acolhido e
                                acompanhado ao longo do processo terapêutico.
                            </p>
                            <p>
                                Acredito em uma escuta atenta, em intervenções feitas no momento certo e em uma relação
                                terapêutica construída com presença, respeito e empatia.
                            </p>
                            <p>
                                Cada paciente é acompanhado de forma única, considerando sua história, seus conflitos e o seu tempo.
                            </p>
                        </div>
                    </div>

                    {/* Coluna direita: foto com bordas arredondadas */}
                    <div className="flex justify-center md:justify-end">
                        <div className="imgContainer">
                            <img
                                src="/sentado.jpeg"
                                alt="Escuta atenta e acolhimento"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Listen;
