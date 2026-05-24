import { FaInstagram } from 'react-icons/fa';
import { Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
    return (
        <footer className="bg-primary text-gray-300 pt-12 pb-6">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
                <div className="grid md:grid-cols-3 gap-8">
                    {/* Coluna 1 - Sobre */}
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-2">Leonardo Fernando dos Santos</h3>
                        <p className="text-primary_fg font-medium mb-3">Psicólogo Clínico | Psicanálise</p>
                        <p className="text-primary_fg text-sm leading-relaxed mb-5">
                            Ofereço um espaço de escuta, acolhimento e reflexão, com foco no sofrimento psíquico,
                            ansiedade e conflitos emocionais.
                        </p>
                        <div className="flex gap-4">
                            <a
                                href="https://instagram.com/psi.leonardos"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary_fg hover:text-primary transition text-2xl"
                                aria-label="Instagram"
                            >
                                <FaInstagram />
                            </a>
                            <a
                                href="mailto:leonardo.psico.pf@gmail.com"
                                className="text-primary_fg hover:text-primary transition text-2xl"
                                aria-label="E-mail"
                            >
                                <Mail />
                            </a>
                        </div>
                    </div>

                    {/* Coluna 2 - Contato */}
                    <div>
                        <h4 className="text-white font-semibold text-lg mb-4">Contato</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3 text-primary_fg">
                                <Phone className="text-primary_fg" size={18} />
                                <span>(54) 8138-3348</span>
                            </li>
                            <li className="flex items-center gap-3 text-primary_fg">
                                <Mail className="text-primary_fg" size={18} />
                                <span>leonardo.psico.pf@gmail.com</span>
                            </li>
                            <li className="flex items-center gap-3 text-primary_fg">
                                <MapPin className="text-primary_fg -mt-1" size={18} />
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
                                <div className="flex justify-between pb-2 border-b border-primary_fg/50 text-primary_fg">
                                    <span>Segunda - Sexta</span>
                                    <span>08:00 - 19:00</span>
                                </div>
                            </li>
                            <li>
                                <div className="flex justify-between pb-2 border-b border-primary_fg/50 text-primary_fg">
                                    <span>Sábado</span>
                                    <span>08:00 - 12:00</span>
                                </div>
                            </li>
                            <li>
                                <div className="flex justify-between text-primary_fg">
                                    <span>Domingo</span>
                                    <span>Fechado</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-primary_fg mt-8 pt-6 text-center text-sm text-primary_fg">
                    © 2026 Leonardo Fernando dos Santos. Todos os direitos reservados.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
