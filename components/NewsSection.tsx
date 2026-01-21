import React from 'react';
import Card from './ui/Card';

// MOCK DATA - Real news from current VSG website
const newsItems = [
    {
        id: 1,
        date: '15 de diciembre, 2025',
        title: 'Acta Asamblea General 2025',
        description: 'Resumen de los temas tratados y acuerdos alcanzados en la Asamblea General Anual de ASPE.',
        category: 'Institucional',
    },
    {
        id: 2,
        date: '27 de septiembre, 2025',
        title: 'Agenda octubre 2025',
        description: 'Calendario de actividades, formaciones y eventos programados para el mes de octubre.',
        category: 'Eventos',
    },
    {
        id: 3,
        date: '4 de septiembre, 2025',
        title: 'Próximas formaciones',
        description: 'Información sobre los cursos de formación continua disponibles para profesores de español.',
        category: 'Formación',
    },
    {
        id: 4,
        date: '4 de julio, 2025',
        title: 'Premios ASPE trabajos de Bachillerato 2025',
        description: 'Anuncio de los ganadores de los premios ASPE a los mejores trabajos de bachillerato en español.',
        category: 'Premios',
    },
    {
        id: 5,
        date: '1 de mayo, 2025',
        title: 'Agenda mayo 2025',
        description: 'Actividades y eventos programados para el mes de mayo, incluyendo talleres y encuentros.',
        category: 'Eventos',
    },
];

const NewsSection: React.FC = () => {
    return (
        <section id="actualidades" className="section-padding bg-secondary-50">
            <div className="container-custom">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="heading-2 mb-6">Actualidades</h2>
                    <p className="text-body">
                        Mantente informado sobre las últimas noticias, eventos y actividades de ASPE.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {newsItems.map((item, index) => (
                        <Card
                            key={item.id}
                            className="animate-slide-up"
                            style={{ animationDelay: `${index * 100}ms` } as React.CSSProperties}
                        >
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                                        {item.category}
                                    </span>
                                    <span className="text-xs text-secondary-500">
                                        {item.date}
                                    </span>
                                </div>
                                <h3 className="text-xl font-semibold text-secondary-900 mb-3 line-clamp-2">
                                    {item.title}
                                </h3>
                                <p className="text-secondary-600 mb-4 line-clamp-3">
                                    {item.description}
                                </p>
                                <button className="text-primary-600 hover:text-primary-700 font-semibold text-sm flex items-center group">
                                    Leer más
                                    <svg
                                        className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Newsletter Subscription */}
                <div className="max-w-2xl mx-auto">
                    <Card hover={false} className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
                        <div className="p-8 md:p-12 text-center">
                            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold mb-3">
                                Suscríbete a nuestro boletín
                            </h3>
                            <p className="text-blue-100 mb-6">
                                Recibe por correo electrónico información de los eventos más actuales.
                            </p>
                            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                                <input
                                    type="email"
                                    placeholder="Tu correo electrónico"
                                    className="flex-1 px-4 py-3 rounded-lg text-secondary-900 focus:outline-none focus:ring-2 focus:ring-white"
                                    required
                                />
                                <button
                                    type="submit"
                                    className="px-6 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
                                >
                                    Suscribirse
                                </button>
                            </form>
                        </div>
                    </Card>
                </div>
            </div>
        </section>
    );
};

export default NewsSection;
