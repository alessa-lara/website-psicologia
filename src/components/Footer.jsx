import { FaInstagram, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
                <div className="grid md:grid-cols-3 gap-8">
                    {/* Coluna 1 - Sobre */}
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-2">Leonardo Fernando dos Santos</h3>
                        <p className="text-primary font-medium mb-3">Psicólogo Clínico / Psicanálise</p>
                        <p className="text-gray-400 text-sm leading-relaxed mb-5">
                            Ofereço um espaço de escuta, acolhimento e reflexão, com foco no sofrimento psíquico,
                            ansiedade e conflitos emocionais.
                        </p>
                        <div className="flex gap-4">
                            <a
                                href="https://instagram.com/psi.leonardos"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-primary transition text-2xl"
                                aria-label="Instagram"
                            >
                                <FaInstagram />
                            </a>
                            <a
                                href="mailto:leonardo.psico.pf@gmail.com"
                                className="text-gray-400 hover:text-primary transition text-2xl"
                                aria-label="E-mail"
                            >
                                <FaEnvelope />
                            </a>
                        </div>
                    </div>

                    {/* Coluna 2 - Contato */}
                    <div>
                        <h4 className="text-white font-semibold text-lg mb-4">Contato</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3">
                                <FaPhoneAlt className="text-primary" />
                                <span>(54) 8138-3348</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FaEnvelope className="text-primary" />
                                <span>leonardo.psico.pf@gmail.com</span>
                            </li>
                            <li className="flex gap-3">
                                <FaMapMarkerAlt className="text-primary mt-1" />
                                <span>
                                    Clinical Center – R. Uruguai, 1969
                                    <br />
                                    Centro, Passo Fundo – RS
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* Coluna 3 - Horários com linha suave entre os itens */}
                    <div>
                        <h4 className="text-white font-semibold text-lg mb-4">Horários</h4>
                        <ul className="space-y-2">
                            <li>
                                <div className="flex justify-between pb-2 border-b border-gray-700/50">
                                    <span>Segunda - Sexta</span>
                                    <span>08:00 - 19:00</span>
                                </div>
                            </li>
                            <li>
                                <div className="flex justify-between pb-2 border-b border-gray-700/50">
                                    <span>Sábado</span>
                                    <span>08:00 - 12:00</span>
                                </div>
                            </li>
                            <li>
                                <div className="flex justify-between">
                                    <span>Domingo</span>
                                    <span>Fechado</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-500">
                    © 2026 Leonardo Fernando dos Santos. Todos os direitos reservados.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
