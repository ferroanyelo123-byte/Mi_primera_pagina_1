
import React from 'react';
import { ImageEditor } from './components/ImageEditor';
import { Button } from './components/Button';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Header / Nav */}
      <header className="sticky top-0 z-50 glass border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
              <i className="fas fa-wand-magic-sparkles text-white text-xl"></i>
            </div>
            <span className="text-xl font-bold tracking-tight">VisualImpact<span className="text-rose-500">.AI</span></span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
            <a href="#inicio" className="hover:text-white transition-colors">Inicio</a>
            <a href="#servicios" className="hover:text-white transition-colors">Servicios</a>
            <a href="#ia-tool" className="hover:text-white transition-colors">Editor IA</a>
            <a href="#contacto" className="hover:text-white transition-colors">Contacto</a>
          </nav>
          <Button variant="secondary" className="hidden sm:flex text-sm py-2">
            Contactar
          </Button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section id="inicio" className="pt-20 pb-16 px-6 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/20 text-indigo-300 text-sm font-semibold animate-bounce">
              <span className="flex h-2 w-2 rounded-full bg-indigo-500"></span>
              4 Años de Experiencia en Cusco
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
              Atrae más clientes con <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-rose-400 to-amber-400">
                Contenido Visual que Impacta
              </span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Transformamos tu comunicación en redes sociales con diseños educativos, limpios y modernos. Haz que tu marca conecte visualmente con tu audiencia.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button onClick={() => document.getElementById('ia-tool')?.scrollIntoView({ behavior: 'smooth' })}>
                Prueba el Editor IA
              </Button>
              <Button variant="outline">
                Ver Portafolio
              </Button>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="servicios" className="py-24 px-6 bg-slate-900/40 border-y border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestros Servicios</h2>
              <div className="w-20 h-1.5 bg-indigo-500 mx-auto rounded-full"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { 
                  icon: "fa-palette", 
                  title: "Diseño Educativo", 
                  desc: "Posts que combinan valor informativo con estética profesional para educar a tu audiencia." 
                },
                { 
                  icon: "fa-layer-group", 
                  title: "Formatos Variados", 
                  desc: "Carruseles, posts únicos y guías visuales optimizadas para cada red social." 
                },
                { 
                  icon: "fa-sparkles", 
                  title: "Diseño Limpio", 
                  desc: "Estilo moderno y minimalista que respeta y eleva la identidad de tu marca." 
                },
                { 
                  icon: "fa-chart-line", 
                  title: "Más Engagement", 
                  desc: "Estrategias visuales diseñadas para fomentar la interacción y fidelización." 
                }
              ].map((service, idx) => (
                <div key={idx} className="glass p-8 rounded-3xl hover:bg-white/10 transition-all group">
                  <div className="w-14 h-14 bg-indigo-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <i className={`fas ${service.icon} text-2xl text-indigo-400`}></i>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AI Editor Feature Section */}
        <section id="ia-tool" className="py-24 px-6 relative overflow-hidden">
          {/* Decorative gradients */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-500/10 blur-[120px] rounded-full -z-10"></div>
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-indigo-500/10 blur-[100px] rounded-full -z-10"></div>
          
          <ImageEditor />
        </section>

        {/* Why Choose Us */}
        <section className="py-24 px-6 bg-indigo-950/20">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold">¿Por qué elegirnos?</h2>
              <div className="space-y-4">
                {[
                  "Adaptación total a la esencia de tu marca.",
                  "Experiencia y enfoque local con base en Cusco.",
                  "Formatos flexibles: Facebook, Instagram, LinkedIn y más.",
                  "Incremento real del engagement de tu comunidad."
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 text-slate-300">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center">
                      <i className="fas fa-check text-green-400 text-xs"></i>
                    </div>
                    {item}
                  </div>
                ))}
              </div>
              <Button>Comenzar mi Proyecto</Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden glass border-white/10 p-2">
                <img 
                  src="https://picsum.photos/id/20/800/800" 
                  alt="Portfolio sample" 
                  className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl border border-white/10 shadow-2xl">
                <div className="text-4xl font-bold text-rose-500">4+</div>
                <div className="text-sm font-medium text-slate-400">Años de Trayectoria</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Footer */}
        <section id="contacto" className="py-24 px-6 text-center">
          <div className="max-w-3xl mx-auto glass p-12 rounded-[3rem] border border-white/10">
            <h2 className="text-4xl font-bold mb-6">¿Listo para destacar?</h2>
            <p className="text-slate-400 mb-10 text-lg">
              Cuéntanos qué necesitas y recibe un diseño único adaptado a tu marca. 
              Atrae y fideliza clientes con posts educativos y visuales.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button className="w-full sm:w-auto px-10">Enviar Mensaje</Button>
              <Button variant="outline" className="w-full sm:w-auto px-10">WhatsApp</Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-white/10 text-center text-slate-500 text-sm">
        <p>© 2024 Visual Impact AI Studio - Cusco, Perú. Todos los derechos reservados.</p>
        <div className="mt-4 flex justify-center gap-6">
          <a href="#" className="hover:text-white transition-colors"><i className="fab fa-instagram"></i></a>
          <a href="#" className="hover:text-white transition-colors"><i className="fab fa-facebook-f"></i></a>
          <a href="#" className="hover:text-white transition-colors"><i className="fab fa-linkedin-in"></i></a>
        </div>
      </footer>
    </div>
  );
};

export default App;
