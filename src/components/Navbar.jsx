import { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const menuItems = [
        { name: "INICIO", id: "inicio" },
        { name: "SOBRE", id: "sobre" },
        { name: "SAÚDE", id: "saude" },
        { name: "SERVIÇOS", id: "servicos" },
        { name: "TERAPIA", id: "terapia" },
        { name: "DEPOIMENTOS", id: "depoimentos" },
        { name: "DÚVIDAS", id: "duvidas" },
        { name: "CONTATO", id: "contato" },
    ];

    const handleScroll = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsOpen(false); // fecha o menu mobile
        }
    };

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="flex justify-between items-center px-6 md:px-16 py-4">
                <h1 className="text-2xl font-bold text-primary cursor-pointer" onClick={() => handleScroll('inicio')}>
                    Leonardo Santos
                </h1>

                {/* Menu desktop */}
                <ul className="hidden lg:flex gap-8 text-gray-700 font-medium">
                    {menuItems.map((item) => (
                        <li
                            key={item.id}
                            className="hover:text-primary cursor-pointer"
                            onClick={() => handleScroll(item.id)}
                        >
                            {item.name}
                        </li>
                    ))}
                </ul>

                {/* Botão hambúrguer */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="lg:hidden text-gray-700 focus:outline-none text-2xl"
                    aria-label="Menu"
                >
                    {isOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>

            {/* Menu mobile dropdown */}
            {isOpen && (
                <div className="lg:hidden bg-white border-t border-gray-100 py-4 px-6 shadow-lg">
                    <ul className="flex flex-col space-y-4 text-gray-700 font-medium">
                        {menuItems.map((item) => (
                            <li
                                key={item.id}
                                className="hover:text-primary cursor-pointer py-1"
                                onClick={() => handleScroll(item.id)}
                            >
                                {item.name}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
