import React from 'react';
import Link from 'next/link';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-secondary-900 text-white">
            <div className="container-custom py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* About */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">ASPE</h3>
                        <p className="text-secondary-300 text-sm leading-relaxed">
                            Asociación Suiza de Profesores de Español, miembro de VSG-SSPES.
                            Promoviendo la excelencia en la enseñanza del español en Suiza.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">Enlaces Rápidos</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/#asociacion" className="text-secondary-300 hover:text-white transition-colors text-sm">
                                    Sobre Nosotros
                                </Link>
                            </li>
                            <li>
                                <Link href="/#actualidades" className="text-secondary-300 hover:text-white transition-colors text-sm">
                                    Actualidades
                                </Link>
                            </li>
                            <li>
                                <a
                                    href="http://www.vsg-sspes.ch/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-secondary-300 hover:text-white transition-colors text-sm"
                                >
                                    VSG-SSPES
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">Contacto</h3>
                        <div className="space-y-3 text-sm">
                            <div>
                                <p className="text-secondary-400 mb-1">Presidencia:</p>
                                <a
                                    href="mailto:aspesuiza.presi@gmail.com"
                                    className="text-secondary-300 hover:text-white transition-colors"
                                >
                                    aspesuiza.presi@gmail.com
                                </a>
                            </div>
                            <div>
                                <p className="text-secondary-400 mb-1">Información General:</p>
                                <a
                                    href="mailto:aspesuiza.info@gmail.com"
                                    className="text-secondary-300 hover:text-white transition-colors"
                                >
                                    aspesuiza.info@gmail.com
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-secondary-700 pt-8 mt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <p className="text-secondary-400 text-sm">
                            © {currentYear} ASPE. Todos los derechos reservados.
                        </p>
                        <p className="text-secondary-400 text-sm">
                            Asociación sin fines de lucro
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
