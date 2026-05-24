import { useState } from 'react';
import { FaMapMarkerAlt, FaCommentDots, FaInstagram } from 'react-icons/fa';
import { MapPin, MessageCircle } from 'lucide-react';

const Contact = () => {
    const [nome, setNome] = useState('');
    const [mensagem, setMensagem] = useState('');

    const handleEnviarMensagem = (e) => {
        e.preventDefault();
        if (!nome.trim() || !mensagem.trim()) {
            alert('Por favor, preencha seu nome e a mensagem.');
            return;
        }
        const telefone = '555481383348';
        const texto = `Olá, me chamo ${nome}. Gostaria de agendar uma consulta. Mensagem: ${mensagem}`;
        const textoCodificado = encodeURIComponent(texto);
        const url = `https://api.whatsapp.com/send?phone=${telefone}&text=${textoCodificado}`;
        window.open(url, '_blank');
    };

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
                <div className="grid md:grid-cols-2 gap-12">
                    {/* Coluna esquerda - informações */}
                    <div>
                        <h3 className="text-primary font-semibold tracking-wide text-sm uppercase mb-2">
                            FALE CONOSCO
                        </h3>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Agende sua consulta
                        </h2>
                        <p className="text-gray-600 text-lg mb-8">
                            Dê o primeiro passo em direção ao seu bem-estar. Preencha o formulário e entraremos
                            em contato para encontrar o melhor horário para você.
                        </p>

                        <div className="space-y-6">
                            {/* Localização */}
                            <div className="flex items-start gap-4">
                                <div className="bg-gray-100 rounded-full p-3 flex-shrink-0">
                                    <MapPin className="text-primary text-xl" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Localização</h4>
                                    <p className="text-gray-600">
                                        Clinical Center – Passo Fundo
                                        <br />
                                        R. Uruguai, 1969 – Centro
                                        <br />
                                        Passo Fundo – RS, CEP 99010-111
                                    </p>
                                </div>
                            </div>

                            {/* Contato Direto com ícone de chat */}
                            <div className="flex items-start gap-4">
                                <div className="bg-gray-100 rounded-full p-3 flex-shrink-0">
                                    <MessageCircle className="text-primary text-xl" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Contato Direto</h4>
                                    <p className="text-gray-600">
                                        leonardo.psico.pf@gmail.com
                                        <br />
                                        (54) 8138-3348
                                    </p>
                                </div>
                            </div>

                            {/* instagram */}
                            <a
                                href="https://instagram.com/psi.leonardos"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-start gap-4 group"
                            >
                                <div className="bg-gray-100 rounded-full p-3 flex-shrink-0 transition-colors duration-300 group-hover:bg-primary">
                                    <FaInstagram className="text-primary text-xl transition-colors duration-300 group-hover:text-white" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 group-hover:text-primary">Instagram</h4>
                                    <span className="text-gray-900 transition-colors duration-300 group-hover:text-primary">
                                        @psi.leonardos
                                    </span>
                                </div>
                            </a>

                        </div>
                    </div>

                    {/* Coluna direita - formulário */}
                    <div className="bg-gray-50 rounded-2xl p-6 md:p-8 shadow-md">
                        <form onSubmit={handleEnviarMensagem} className="space-y-5">
                            <div>
                                <label htmlFor="nome" className="block text-gray-700 font-medium mb-2">
                                    Nome Completo
                                </label>
                                <input
                                    type="text"
                                    id="nome"
                                    value={nome}
                                    onChange={(e) => setNome(e.target.value)}
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                    placeholder="Seu nome"
                                />
                            </div>

                            <div>
                                <label htmlFor="mensagem" className="block text-gray-700 font-medium mb-2">
                                    Como posso ajudar?
                                </label>
                                <textarea
                                    id="mensagem"
                                    rows={4}
                                    value={mensagem}
                                    onChange={(e) => setMensagem(e.target.value)}
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent h-40 overflow-y-auto resize-none"
                                    placeholder="Conte um pouco sobre o que você busca..."
                                />
                            </div>

                            {/* Botões lado a lado */}
                            <div className="flex flex-col w-full gap-4">
                                <button
                                    type="submit"
                                    className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary_dark transition font-medium text-center"
                                >
                                    Enviar Mensagem
                                </button>
                                <a
                                    href="https://api.whatsapp.com/send?phone=555481383348&text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary_dark transition font-medium"
                                >
                                    Agendar via WhatsApp
                                </a>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
