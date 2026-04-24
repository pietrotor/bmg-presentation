'use client';

import { useState, useEffect } from 'react';

export default function PresentationPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const slides = [
    {
      type: 'title',
      title: 'CodeSprint',
      subtitle: 'Transformando ideas en soluciones digitales',
    },
    {
      type: 'about',
      title: '¿Quiénes somos?',
      content: 'CodeSprint es una agencia especializada en desarrollo web y móvil. Transformamos ideas en soluciones digitales innovadoras que generan impacto real en los negocios.',
    },
    {
      type: 'services',
      title: 'Nuestros Servicios',
      services: [
        { icon: '🌐', name: 'Desarrollo Web', desc: 'Sitios modernos y responsive' },
        { icon: '📱', name: 'Apps Móviles', desc: 'Aplicaciones iOS y Android' },
        { icon: '🎨', name: 'Diseño UX/UI', desc: 'Interfaces intuitivas y bellas' },
        { icon: '⚙️', name: 'Consultoría Tech', desc: 'Estrategia digital y modernización' },
      ],
    },
    {
      type: 'portfolio',
      title: 'Proyectos Destacados',
      projects: [
        { name: 'E-commerce Global', client: 'Retail Corp', result: '+320% en ventas' },
        { name: 'App de Delivery', client: 'FoodHub', result: '+45K usuarios' },
        { name: 'Platform SaaS', client: 'TechStart', result: 'Licenciado en 5 países' },
      ],
    },
    {
      type: 'stats',
      title: 'Nuestro Impacto',
      stats: [
        { number: 150, label: 'Proyectos completados', suffix: '+' },
        { number: 98, label: 'Tasa de satisfacción', suffix: '%' },
        { number: 500, label: 'Clientes activos', suffix: '+' },
        { number: 8, label: 'Años de experiencia', suffix: '' },
      ],
    },
    {
      type: 'team',
      title: 'Nuestro Equipo',
      team: [
        { name: 'María Rodríguez', role: 'Directora General' },
        { name: 'Carlos López', role: 'CTO' },
        { name: 'Ana Martínez', role: 'Diseñadora Jefe' },
        { name: 'Juan Sánchez', role: 'PM Sénior' },
      ],
    },
    {
      type: 'tech',
      title: 'Tecnologías que Usamos',
      techs: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS', 'Docker', 'GraphQL'],
    },
    {
      type: 'clients',
      title: 'Clientes que Confían en Nosotros',
      clients: ['TechCorp', 'RetailMax', 'FinanceHub', 'HealthPlus', 'EduSmart', 'LogisticsPro'],
    },
    {
      type: 'process',
      title: 'Nuestro Proceso',
      steps: [
        { num: '01', title: 'Descubrimiento', desc: 'Entendemos tus necesidades' },
        { num: '02', title: 'Diseño', desc: 'Prototipamos la solución' },
        { num: '03', title: 'Desarrollo', desc: 'Construimos con calidad' },
        { num: '04', title: 'Lanzamiento', desc: 'Desplegamos y optimizamos' },
      ],
    },
    {
      type: 'testimonials',
      title: 'Lo que Dicen Nuestros Clientes',
      testimonials: [
        { quote: 'Excelente equipo, entregaron antes de lo previsto', author: 'CEO RetailMax' },
        { quote: 'Superaron nuestras expectativas en diseño y funcionalidad', author: 'CTO TechCorp' },
        { quote: 'Solución escalable y mantenible para el futuro', author: 'Founder FinanceHub' },
      ],
    },
    {
      type: 'pricing',
      title: 'Planes de Precios',
      plans: [
        { name: 'Startup', price: '$5K', features: ['MVP', 'Equipo dedicado', 'Soporte 24/7'] },
        { name: 'Scale', price: '$15K', features: ['App completa', 'Equipo expandido', 'Analytics'] },
        { name: 'Enterprise', price: 'Custom', features: ['Solución integral', 'Equipo premium', 'SLA garantizado'] },
      ],
    },
    {
      type: 'cta',
      title: '¿Listo para transformar tu idea?',
      subtitle: 'Contáctanos hoy y comienza tu viaje digital',
      buttonText: 'Agendar una llamada',
    },
    {
      type: 'contact',
      title: 'Contacto',
      contact: {
        email: 'hola@codesprint.com',
        phone: '+34 912 345 678',
        location: 'Madrid, España',
        social: ['LinkedIn', 'Twitter', 'GitHub'],
      },
    },
  ];

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      } else if (e.key === 'ArrowLeft') {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
      } else if (e.key === 'f' || e.key === 'F') {
        setIsFullscreen(!isFullscreen);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isFullscreen, slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const renderSlide = () => {
    const slide = slides[currentSlide];

    switch (slide.type) {
      case 'title':
        return (
          <div className="flex flex-col items-center justify-center h-full animate-in fade-in duration-1000">
            <img src="/logo-codesprint.png" alt="CodeSprint Logo" className="h-32 mb-8 animate-in slide-in-from-top duration-1000" />
            <h1 className="text-7xl font-bold text-orange-600 mb-4 animate-in slide-in-from-bottom duration-1000">
              {slide.title}
            </h1>
            <p className="text-2xl text-gray-400 animate-in slide-in-from-bottom duration-1000 delay-200">
              {slide.subtitle}
            </p>
          </div>
        );

      case 'about':
        return (
          <div className="flex flex-col items-center justify-center h-full px-12 animate-in fade-in duration-1000">
            <h2 className="text-5xl font-bold text-white mb-8 animate-in slide-in-from-bottom duration-1000">
              {slide.title}
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl text-center animate-in slide-in-from-bottom duration-1000 delay-200">
              {slide.content}
            </p>
          </div>
        );

      case 'services':
        return (
          <div className="flex flex-col h-full px-12 py-16 animate-in fade-in duration-1000">
            <h2 className="text-5xl font-bold text-white mb-12 animate-in slide-in-from-bottom duration-1000">
              {slide.title}
            </h2>
            <div className="grid grid-cols-2 gap-8 flex-1">
              {slide.services?.map((service, i) => (
                <div
                  key={i}
                  className="bg-gray-900 p-8 rounded-lg hover:bg-orange-600 transition-colors duration-300 animate-in slide-in-from-bottom duration-1000"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-bold text-white mb-2">{service.name}</h3>
                  <p className="text-gray-300">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'portfolio':
        return (
          <div className="flex flex-col h-full px-12 py-16 animate-in fade-in duration-1000">
            <h2 className="text-5xl font-bold text-white mb-12 animate-in slide-in-from-bottom duration-1000">
              {slide.title}
            </h2>
            <div className="space-y-4 flex-1">
              {slide.projects?.map((project, i) => (
                <div
                  key={i}
                  className="bg-gray-900 p-6 rounded-lg flex justify-between items-center hover:bg-orange-600 transition-colors duration-300 animate-in slide-in-from-bottom duration-1000"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div>
                    <h3 className="text-xl font-bold text-white">{project.name}</h3>
                    <p className="text-gray-400">{project.client}</p>
                  </div>
                  <p className="text-orange-600 font-bold text-lg">{project.result}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'stats':
        return (
          <div className="flex flex-col h-full px-12 py-16 animate-in fade-in duration-1000">
            <h2 className="text-5xl font-bold text-white mb-12 animate-in slide-in-from-bottom duration-1000">
              {slide.title}
            </h2>
            <div className="grid grid-cols-4 gap-8 flex-1 place-items-center">
              {slide.stats?.map((stat, i) => (
                <StatCard key={i} stat={stat} delay={i * 100} isActive={currentSlide === 4} />
              ))}
            </div>
          </div>
        );

      case 'team':
        return (
          <div className="flex flex-col h-full px-12 py-16 animate-in fade-in duration-1000">
            <h2 className="text-5xl font-bold text-white mb-12 animate-in slide-in-from-bottom duration-1000">
              {slide.title}
            </h2>
            <div className="grid grid-cols-4 gap-6 flex-1">
              {slide.team?.map((member, i) => (
                <div
                  key={i}
                  className="bg-gray-900 p-6 rounded-lg text-center hover:bg-orange-600 transition-colors duration-300 animate-in slide-in-from-bottom duration-1000"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="w-24 h-24 bg-gradient-to-br from-orange-600 to-red-600 rounded-full mx-auto mb-4"></div>
                  <h3 className="text-lg font-bold text-white">{member.name}</h3>
                  <p className="text-gray-400 text-sm">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'tech':
        return (
          <div className="flex flex-col h-full px-12 py-16 animate-in fade-in duration-1000">
            <h2 className="text-5xl font-bold text-white mb-12 animate-in slide-in-from-bottom duration-1000">
              {slide.title}
            </h2>
            <div className="flex flex-wrap gap-4 flex-1 content-center">
              {slide.techs?.map((tech, i) => (
                <div
                  key={i}
                  className="bg-orange-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-500 transition-colors duration-300 animate-in slide-in-from-bottom duration-1000"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
        );

      case 'clients':
        return (
          <div className="flex flex-col h-full px-12 py-16 animate-in fade-in duration-1000">
            <h2 className="text-5xl font-bold text-white mb-12 animate-in slide-in-from-bottom duration-1000">
              {slide.title}
            </h2>
            <div className="grid grid-cols-3 gap-8 flex-1 place-items-center">
              {slide.clients?.map((client, i) => (
                <div
                  key={i}
                  className="bg-gray-900 w-full h-32 rounded-lg flex items-center justify-center hover:bg-orange-600 transition-colors duration-300 animate-in slide-in-from-bottom duration-1000"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <p className="text-xl font-bold text-gray-300">{client}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'process':
        return (
          <div className="flex flex-col h-full px-12 py-16 animate-in fade-in duration-1000">
            <h2 className="text-5xl font-bold text-white mb-12 animate-in slide-in-from-bottom duration-1000">
              {slide.title}
            </h2>
            <div className="grid grid-cols-4 gap-6 flex-1">
              {slide.steps?.map((step, i) => (
                <div
                  key={i}
                  className="text-center animate-in slide-in-from-bottom duration-1000"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="bg-orange-600 text-white text-3xl font-bold w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    {step.num}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-gray-400">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'testimonials':
        return (
          <div className="flex flex-col h-full px-12 py-16 animate-in fade-in duration-1000">
            <h2 className="text-5xl font-bold text-white mb-12 animate-in slide-in-from-bottom duration-1000">
              {slide.title}
            </h2>
            <div className="space-y-6 flex-1">
              {slide.testimonials?.map((testimonial, i) => (
                <div
                  key={i}
                  className="bg-gray-900 p-8 rounded-lg border-l-4 border-orange-600 animate-in slide-in-from-bottom duration-1000"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <p className="text-lg text-gray-300 italic mb-4">"{testimonial.quote}"</p>
                  <p className="text-orange-600 font-semibold">— {testimonial.author}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'pricing':
        return (
          <div className="flex flex-col h-full px-12 py-16 animate-in fade-in duration-1000">
            <h2 className="text-5xl font-bold text-white mb-12 animate-in slide-in-from-bottom duration-1000">
              {slide.title}
            </h2>
            <div className="grid grid-cols-3 gap-8 flex-1">
              {slide.plans?.map((plan, i) => (
                <div
                  key={i}
                  className="bg-gray-900 p-8 rounded-lg text-center hover:bg-orange-600 transition-colors duration-300 animate-in slide-in-from-bottom duration-1000"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-4xl font-bold text-orange-600 mb-6">{plan.price}</p>
                  <ul className="text-left space-y-2">
                    {plan.features?.map((feature, j) => (
                      <li key={j} className="text-gray-300">
                        ✓ {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );

      case 'cta':
        return (
          <div className="flex flex-col items-center justify-center h-full px-12 animate-in fade-in duration-1000">
            <h2 className="text-5xl font-bold text-white mb-6 animate-in slide-in-from-bottom duration-1000">
              {slide.title}
            </h2>
            <p className="text-2xl text-gray-400 mb-12 animate-in slide-in-from-bottom duration-1000 delay-200">
              {slide.subtitle}
            </p>
            <button className="bg-orange-600 hover:bg-orange-500 text-white px-10 py-4 rounded-lg text-xl font-bold transition-colors duration-300 animate-in slide-in-from-bottom duration-1000 delay-300">
              {slide.buttonText}
            </button>
          </div>
        );

      case 'contact':
        return (
          <div className="flex flex-col items-center justify-center h-full px-12 animate-in fade-in duration-1000">
            <h2 className="text-5xl font-bold text-white mb-12 animate-in slide-in-from-bottom duration-1000">
              {slide.title}
            </h2>
            <div className="text-center space-y-6 animate-in slide-in-from-bottom duration-1000 delay-200">
              <div>
                <p className="text-gray-400 text-lg mb-2">Email</p>
                <p className="text-2xl font-bold text-orange-600">{slide.contact?.email}</p>
              </div>
              <div>
                <p className="text-gray-400 text-lg mb-2">Teléfono</p>
                <p className="text-2xl font-bold text-orange-600">{slide.contact?.phone}</p>
              </div>
              <div>
                <p className="text-gray-400 text-lg mb-2">Ubicación</p>
                <p className="text-2xl font-bold text-orange-600">{slide.contact?.location}</p>
              </div>
              <div className="flex gap-6 justify-center mt-8">
                {slide.contact?.social?.map((social, i) => (
                  <button
                    key={i}
                    className="bg-orange-600 hover:bg-orange-500 text-white px-6 py-2 rounded-lg transition-colors duration-300"
                  >
                    {social}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full h-screen bg-black text-white overflow-hidden">
      <style>{`
        @keyframes slide-in-from-bottom {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-in {
          animation: slide-in-from-bottom forwards;
        }
        .delay-200 {
          animation-delay: 200ms;
        }
        .delay-300 {
          animation-delay: 300ms;
        }
      `}</style>

      {/* Slide Container */}
      <div className="w-full h-full">{renderSlide()}</div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 bg-orange-600 hover:bg-orange-500 text-white p-3 rounded-full transition-colors duration-300 z-10"
      >
        ←
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 bg-orange-600 hover:bg-orange-500 text-white p-3 rounded-full transition-colors duration-300 z-10"
      >
        →
      </button>

      {/* Fullscreen Button */}
      <button
        onClick={() => setIsFullscreen(!isFullscreen)}
        className="absolute top-6 right-6 bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-lg transition-colors duration-300 z-10"
      >
        {isFullscreen ? 'Exit' : 'Fullscreen'}
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`w-3 h-3 rounded-full transition-colors duration-300 ${
              i === currentSlide ? 'bg-orange-600' : 'bg-gray-600'
            }`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 h-1 bg-orange-600" style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}></div>

      {/* Slide Counter */}
      <div className="absolute top-6 left-6 text-gray-400 text-sm">
        {currentSlide + 1} / {slides.length}
      </div>
    </div>
  );
}

function StatCard({ stat, delay, isActive }: { stat: any; delay: number; isActive: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setCount(0);
      return;
    }

    const target = stat.number;
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);

    return () => clearInterval(interval);
  }, [isActive, stat.number]);

  return (
    <div
      className="bg-gray-900 p-8 rounded-lg text-center hover:bg-orange-600 transition-colors duration-300 animate-in slide-in-from-bottom duration-1000"
      style={{ animationDelay: `${delay}ms` }}
    >
      <p className="text-5xl font-bold text-orange-600 mb-2">
        {count}
        {stat.suffix}
      </p>
      <p className="text-gray-300">{stat.label}</p>
    </div>
  );
}
