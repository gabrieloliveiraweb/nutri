import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Instagram, 
  Linkedin, 
  Mail, 
  Phone, 
  ChevronRight, 
  Menu, 
  X, 
  User, 
  Activity, 
  CheckCircle2,
  ArrowUpRight,
  Star,
  Leaf,
  Facebook,
  Twitter,
  MapPin
} from 'lucide-react';

// Color Palette based on client specifications
const COLORS = {
  primary: '#506750', // Forest Green
  accent: '#87A481', // Sage Green for highlights
  bgLight: '#FDFCF8', 
  text: '#1A1C19',
  muted: '#6B7E6F'
};

const Button = ({ children, className = '', variant = 'primary', ...props }: any) => {
  const isPrimary = variant === 'primary';
  const isWhite = variant === 'white';
  
  return (
    <motion.button 
      whileHover={{ scale: 1.02, backgroundColor: variant === 'primary' ? '#789372' : undefined }}
      whileTap={{ scale: 0.98 }}
      className={`px-8 py-4 rounded-full font-bold uppercase tracking-tighter text-xs flex items-center justify-center gap-3 transition-all shadow-md active:shadow-sm ${
        isPrimary ? 'bg-[#87A481] text-white' : 
        isWhite ? 'bg-white text-[#506750] hover:bg-gray-100' : 
        'border-2 border-[#506750] text-[#506750] hover:bg-[#506750] hover:text-white'
      } ${className}`}
      {...props}
    >
      {children}
      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${isPrimary ? 'bg-white/10' : isWhite ? 'bg-[#506750]/10' : 'bg-current opacity-20'}`}>
        <ArrowUpRight size={12} />
      </div>
    </motion.button>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="h-screen w-full bg-[#FDFCF8] flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-10 h-10 border-4 border-[#506750] border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#1A1C19] font-sans selection:bg-[#506750] selection:text-white overflow-x-hidden">
      
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-[#FDFCF8]/90 backdrop-blur-md border-b border-gray-100 px-6 py-4 md:px-12">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className="w-8 h-8 bg-[#506750] rounded-sm flex items-center justify-center text-white">
               <Leaf size={16} />
            </div>
            <span className="text-xl font-black tracking-tighter text-[#506750]">COX<span className="text-[#87A481]">.</span>ESTRATÉGIA</span>
          </div>

          <nav className="hidden md:flex gap-8 items-center font-bold text-[10px] uppercase tracking-widest text-[#506750]">
            <a href="#home" className="hover:text-[#87A481] transition-colors">Início</a>
            <a href="#para-quem" className="hover:text-[#6B7E6F] transition-colors">Para quem?</a>
            <a href="#metodo" className="hover:text-[#6B7E6F] transition-colors">Método</a>
            <a href="#sobre" className="hover:text-[#6B7E6F] transition-colors">Sobre</a>
            <a href="#depoimentos" className="hover:text-[#6B7E6F] transition-colors">Resultados</a>
            <Button className="ml-4 h-11 px-6">Agendar Consulta</Button>
          </nav>

          <button className="md:hidden text-[#506750]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 md:pt-48 md:pb-40 px-6 md:px-12 bg-[#FDFCF8] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-[#506750]/5 rounded-full blur-[80px] md:blur-[120px] -z-10 translate-x-1/4 -translate-y-1/2" />
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 md:gap-16">
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 border border-[#506750]/20 rounded-full text-[10px] font-bold uppercase tracking-widest text-[#506750] mb-6">
                Curitiba & Online • Nutrição Moderna
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[76px] font-extrabold tracking-tighter leading-[1.1] mb-6 md:mb-8 max-w-3xl mx-auto lg:mx-0">
                Emagreça com <span className="text-[#506750] italic transition-all duration-500 hover:text-[#87A481]">Estratégia</span> e Ciência.
              </h1>
              <p className="text-base md:text-lg text-[#6B7E6F] max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8 md:mb-10 font-medium tracking-tight">
                Resultados reais sem extremismos. Transformamos a sua rotina de forma leve, didática e sustentável.
              </p>
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                <Button className="w-full sm:w-auto">Quero Começar Minha Evolução</Button>
                <div className="flex items-center justify-center lg:justify-start gap-3 px-6 md:px-0 mt-4 sm:mt-0">
                  <div className="flex -space-x-1">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                        <img src={`https://i.pravatar.cc/150?u=${i+20}`} alt="Patient" />
                      </div>
                    ))}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-tight text-[#6B7E6F]">+2k atendimentos</span>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="flex-1 relative w-full max-w-xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              <img 
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2670&auto=format&fit=crop" 
                alt="Nutricionista Gustavo Cox"
                className="w-full h-auto aspect-[4/5] object-cover rounded-[30px] md:rounded-[40px] shadow-2xl grayscale-[0.1] hover:grayscale-0 transition-all border-4 md:border-8 border-white"
              />
              <div className="absolute -bottom-6 -right-4 md:-bottom-10 md:-right-6 lg:-right-10 bg-white p-4 md:p-7 rounded-[24px] md:rounded-[32px] shadow-2xl border border-gray-50 flex items-center gap-3 md:gap-5 max-w-[220px] md:max-w-[300px] group transition-transform hover:translate-y-[-5px]">
                 <div className="w-10 h-10 md:w-12 md:h-12 bg-[#87A481] rounded-xl md:rounded-2xl flex items-center justify-center text-white shrink-0 rotate-3 transition-transform group-hover:rotate-0 shadow-lg shadow-[#87A481]/30">
                    <Activity size={20} className="md:w-6 md:h-6" />
                 </div>
                 <div>
                    <span className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-[#87A481] mb-0.5 md:mb-1 block">Método Cox.</span>
                    <p className="text-xs md:text-sm font-bold text-[#506750] leading-tight">Emagrecimento com precisão.</p>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Ticker */}
      <div className="bg-[#506750] py-4 overflow-hidden border-y border-white/5">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 mx-8 text-white/50 font-bold uppercase tracking-[0.2em] text-[10px]">
              <span>GUSTAVO COX</span>
              <div className="w-1.5 h-1.5 bg-[#87A481] rounded-full" />
              <span>CIÊNCIA E PRATICIDADE</span>
              <div className="w-1.5 h-1.5 bg-[#87A481] rounded-full" />
              <span>RESULTADO SUSTENTÁVEL</span>
              <div className="w-1.5 h-1.5 bg-[#87A481] rounded-full" />
            </div>
          ))}
        </div>
      </div>

      {/* "Para quem é" Section */}
      <section id="para-quem" className="py-16 md:py-32 px-6 md:px-12 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 md:gap-20">
          <div className="flex-1 space-y-10">
            <div className="space-y-4 text-center lg:text-left">
              <span className="text-[#87A481] font-bold uppercase tracking-[0.2em] text-xs px-3 py-1 bg-[#87A481]/10 rounded-full">Público Alvo</span>
              <h2 className="text-3xl md:text-6xl font-bold tracking-tighter leading-tight">Resultados reais para quem tem rotina real.</h2>
              <p className="text-[#6B7E6F] text-base md:text-lg max-w-lg leading-relaxed mx-auto lg:mx-0">
                A nutrição não precisa ser um peso. Criamos soluções para quem trabalha, estuda e quer evoluir sem extremismos.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {[
                { title: 'Iniciantes', icon: Activity, desc: 'Para quem quer começar a treinar e comer bem sem sofrimento.' },
                { title: 'Intermediários', icon: User, desc: 'Para quem já treina mas estacionou nos resultados visuais.' },
                { title: 'Otimização', icon: Leaf, desc: 'Para quem busca máxima performance mental e física no dia a dia.' },
                { title: 'Equilíbrio', icon: CheckCircle2, desc: 'Para quem quer emagrecer sem abrir mão da vida social.' },
              ].map((item, i) => (
                <div key={i} className="p-6 md:p-8 border border-gray-100 rounded-[24px] md:rounded-[30px] hover:border-[#87A481]/40 transition-all group hover:bg-[#FDFCF8] shadow-sm hover:shadow-md">
                  <item.icon className="text-[#506750] group-hover:text-[#87A481] mb-4 group-hover:scale-110 transition-all" size={24} />
                  <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                  <p className="text-sm text-[#6B7E6F]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 w-full max-w-lg mx-auto">
             <div className="relative group overflow-hidden rounded-[30px] md:rounded-[40px]">
                <img 
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2640&auto=format&fit=crop" 
                  alt="Yoga and Health"
                  className="rounded-[30px] md:rounded-[40px] shadow-2xl h-[400px] md:h-[600px] w-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#506750]/30 group-hover:bg-transparent transition-all duration-700" />
                <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 text-white z-10 transition-transform duration-500 group-hover:translate-y-[-10px]">
                   <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#87A481] mb-2 block text-xs md:text-sm">Performance & Saúde</span>
                   <h3 className="text-2xl md:text-3xl font-bold tracking-tight">Viver bem é estratégico.</h3>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-24 md:py-32 bg-[#FDFCF8] px-6 md:px-12 border-y border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="space-y-4">
            <span className="text-[#87A481] font-bold uppercase tracking-[0.2em] text-xs border-b-2 border-[#87A481]">Especialidades</span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">O que entregamos.</h2>
          </div>
          <p className="text-[#6B7E6F] max-w-sm text-sm font-medium">Oferecemos mais do que uma dieta: entregamos um suporte contínuo para que você nunca se sinta perdido.</p>
        </div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { 
              title: 'Emagrecimento Estratégico', 
              img: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?q=80&w=2574&auto=format&fit=crop',
              desc: 'Foco em perda de gordura sem perda de massa magra, utilizando o que há de mais moderno em bioquímica.'
            },
            { 
              title: 'Hipertrofia e Core', 
              img: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2670&auto=format&fit=crop',
              desc: 'Ganho de massa muscular eficiente com foco no seu biotipo e rotina de treinos.'
            },
            { 
              title: 'Reeducação e Autonomia', 
              img: 'https://images.unsplash.com/photo-1466637574441-749b8f19452f?q=80&w=2656&auto=format&fit=crop',
              desc: 'Aprenda a escolher seus alimentos e ganhar autonomia vitalícia sobre sua nutrição.'
            },
          ].map((service, i) => (
            <motion.div 
               key={i}
               whileHover={{ y: -10 }}
               className="bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
            >
              <div className="h-64 relative overflow-hidden">
                <img src={service.img} className="h-full w-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" alt={service.title} />
              </div>
              <div className="p-10 space-y-4">
                <h4 className="font-bold text-2xl tracking-tight leading-tight">{service.title}</h4>
                <p className="text-[#6B7E6F] text-sm leading-relaxed">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Practical Content Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
           <div className="text-center space-y-4 mb-20">
              <span className="text-[#87A481] font-bold uppercase tracking-[0.2em] text-xs">Nutrição Prática</span>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">O Guia da sua Vida Real.</h2>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'Compras Inteligentes', tag: 'Supermercado', img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2574&auto=format&fit=crop' },
                { title: 'Guia de Marmitas', tag: 'Organização', img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=2671&auto=format&fit=crop' },
                { title: 'Receitas Rápidas', tag: 'Praticidade', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2670&auto=format&fit=crop' },
                { title: 'Dicas de Suplementação', tag: 'Performance', img: 'https://images.unsplash.com/photo-1579722820308-d74e571900a9?q=80&w=2670&auto=format&fit=crop' }
              ].map((card, i) => (
                <div key={i} className="aspect-square relative rounded-[30px] overflow-hidden group border border-gray-50 shadow-sm hover:shadow-2xl transition-all cursor-default">
                   <img src={card.img} alt={card.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                   <div className="absolute inset-0 bg-[#506750]/60 group-hover:bg-[#506750]/80 transition-all duration-500" />
                   
                   <div className="relative h-full p-8 flex flex-col justify-between z-10">
                      <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#506750] transition-all">
                         <ChevronRight size={20} />
                      </div>
                      <div className="space-y-2">
                         <span className="text-[10px] uppercase font-bold tracking-widest text-[#87A481] group-hover:text-white/70">{card.tag}</span>
                         <h4 className="font-bold text-xl text-white">{card.title}</h4>
                      </div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section id="metodo" className="py-16 md:py-32 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 md:gap-20">
          <div className="flex-1 relative w-full">
            <img 
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2640&auto=format&fit=crop" 
              alt="Análise de Metodologia"
              className="rounded-[30px] md:rounded-[40px] h-[400px] md:h-[600px] w-full object-cover shadow-2xl grayscale-[0.2]"
            />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 md:-bottom-10 md:-right-10 md:w-40 md:h-40 bg-[#506750] rounded-full flex lg:flex items-center justify-center text-white font-black text-4xl md:text-6xl shadow-2xl z-10">
              G.
            </div>
          </div>
          <div className="flex-1 space-y-10">
            <div className="space-y-4 text-center lg:text-left">
               <span className="text-[#87A481] font-bold uppercase tracking-[0.2em] text-xs">Acompanhamento</span>
               <h2 className="text-3xl md:text-6xl font-bold tracking-tighter leading-tight">Uma metodologia focada no seu resultado.</h2>
            </div>
            <ul className="space-y-6 md:space-y-8">
              {[
                { label: 'Individulidade', text: 'Plano alimentar 100% adaptado aos seus gostos e horários.' },
                { label: 'Proximidade', text: 'Suporte via WhatsApp direto com o profissional para dúvidas.' },
                { label: 'Precisão', text: 'Análise criteriosa de exames e bioimpedância.' },
                { label: 'Facilidade', text: 'Aplicativo exclusivo com seu plano e lista de substituições.' }
              ].map((item, i) => (
                <li key={i} className="flex gap-4 md:gap-6 items-start group">
                  <div className="w-6 h-6 rounded-full border-2 border-[#87A481] shrink-0 mt-1 flex items-center justify-center group-hover:bg-[#87A481] transition-all">
                    <div className="w-2 h-2 bg-[#87A481] rounded-full group-hover:bg-[#1A1C19]" />
                  </div>
                  <div className="text-left">
                    <h5 className="font-bold text-[#506750] uppercase tracking-widest text-[10px] md:text-xs mb-1">{item.label}</h5>
                    <p className="font-medium text-[#6B7E6F] text-sm md:text-base leading-snug group-hover:text-[#1A1C19] transition-colors">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Button className="w-full sm:w-auto">Conhecer o Método Completo</Button>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <div className="px-4 md:px-12 py-10 md:py-16">
        <div className="max-w-7xl mx-auto bg-[#506750] rounded-[40px] md:rounded-[60px] p-10 md:p-32 text-center text-white relative overflow-hidden shadow-2xl">
           <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
           <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} className="relative z-10 space-y-6 md:space-y-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#87A481]">Pronto para o Próximo Passo?</span>
              <h2 className="text-3xl md:text-7xl font-bold tracking-tighter leading-[1.2] md:leading-[1]">A sua transformação real começa agora.</h2>
              <p className="text-white/60 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">Vagas limitadas para acompanhamento mensal premium. Garanta seu lugar na próxima turma.</p>
              <Button variant="white" className="mx-auto w-full sm:w-auto">Agendar Agora via WhatsApp</Button>
           </motion.div>
        </div>
      </div>

      {/* Depoimentos */}
      <section id="depoimentos" className="py-24 md:py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
           <div className="space-y-4 text-center md:text-left">
              <span className="text-[#87A481] font-bold uppercase tracking-[0.2em] text-xs px-3 py-1 bg-[#506750] rounded-full">Comprovação</span>
              <h2 className="text-3xl md:text-6xl font-bold tracking-tighter">O que dizem quem já chegou lá.</h2>
           </div>
           <div className="hidden md:flex gap-3">
             <div className="w-12 h-12 rounded-full border-2 border-[#87A481]/30 flex items-center justify-center text-[#506750] cursor-pointer hover:bg-[#87A481] hover:border-[#87A481] hover:text-[#1A1C19] transition-all"><ChevronRight className="rotate-180" size={20} /></div>
             <div className="w-12 h-12 rounded-full border-2 border-[#87A481]/30 flex items-center justify-center text-[#506750] cursor-pointer hover:bg-[#87A481] hover:border-[#87A481] hover:text-[#1A1C19] transition-all"><ChevronRight size={20} /></div>
           </div>
        </div>

        {/* Marquee Container */}
        <div className="relative">
          <div className="flex animate-marquee-slow whitespace-nowrap gap-6 md:gap-8 pb-10">
            {[...Array(2)].map((_, groupIndex) => (
              <div key={groupIndex} className="flex gap-6 md:gap-8 shrink-0">
                {[
                  { name: 'Ana Beatriz', text: 'Consegui perder 6kg sem deixar de sair aos finais de semana. O acompanhamento é super humano e prático.' },
                  { name: 'Ricardo Mendes', text: 'Finalmente entendi como comer para ganhar músculo. O Gustavo explica tudo de forma muito didática.' },
                  { name: 'Juliana Pires', text: 'Melhorei minha disposição e sono em 2 semanas. A nutrição estratégica mudou meu jogo no trabalho.' },
                  { name: 'Lucas Ferreira', text: 'O método Cox transformou minha rotina. Hoje sei exatamente o que comprar e como me alimentar melhor.' },
                  { name: 'Sofia Alencar', text: 'Sempre tive medo de dietas, mas com o Gustavo descobri que equilíbrio é a chave do resultado real.' },
                ].map((item, i) => (
                  <div key={i} className="w-[300px] md:w-[450px] bg-[#FDFCF8] p-8 md:p-12 rounded-[40px] md:rounded-[50px] space-y-6 md:space-y-8 border border-gray-100 shadow-sm hover:shadow-xl hover:bg-white transition-all group inline-block whitespace-normal">
                     <div className="flex gap-1 text-[#87A481]">
                       {[...Array(5)].map((_, s) => <Star key={s} size={14} fill="currentColor" />)}
                     </div>
                     <p className="text-[#6B7E6F] text-base md:text-lg italic leading-relaxed font-medium group-hover:text-[#1A1C19] transition-colors">
                       &quot;{item.text}&quot;
                     </p>
                     <div className="flex items-center gap-4 md:gap-5">
                        <div className="w-12 h-12 md:w-14 md:h-14 bg-gray-100 rounded-full overflow-hidden border-2 md:border-4 border-white shadow-sm shrink-0">
                          <img src={`https://i.pravatar.cc/150?u=${i + groupIndex * 5 + 30}`} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h5 className="font-bold text-base md:text-lg">{item.name}</h5>
                          <p className="text-[10px] font-bold text-[#506750] uppercase tracking-widest">Paciente Real</p>
                        </div>
                     </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bio Section / Sobre */}
      <section id="sobre" className="py-16 md:py-40 bg-[#FDFCF8] px-6 md:px-12 border-t border-gray-100 overflow-hidden">
         <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row lg:items-stretch gap-12 md:gap-24">
            <div className="flex-1 space-y-8 md:space-y-10">
               <div className="space-y-4 text-center lg:text-left">
                  <span className="inline-block text-[#FDFCF8] font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs py-1 px-3 bg-[#506750] rounded-full">Autoridade & Proximidade</span>
                  <h2 className="text-3xl md:text-7xl font-bold tracking-tighter leading-tight">Quem vai te ajudar nessa jornada?</h2>
               </div>
               <div className="space-y-6">
                 <p className="text-[#6B7E6F] text-lg md:text-xl leading-relaxed italic border-l-4 border-[#87A481] pl-6 md:pl-8 font-medium">
                   &quot;Meu propósito é fornecer clareza e saúde através da nutrição estratégica. Ajudo pessoas comuns a atingirem corpos extraordinários sem extremismos acadêmicos.&quot;
                 </p>
                 <p className="text-[#1A1C19] text-sm md:text-base font-medium leading-relaxed">
                   Gustavo Cox é nutricionista clínico e esportivo, com foco em fisiologia aplicada ao resultado. Com consultório físico em <span className="text-[#506750] font-bold">Curitiba - PR</span> e suporte global, sua missão é democratizar a alta performance nutricional de forma didática, humana e 100% aplicável.
                 </p>
               </div>
               <div className="grid grid-cols-2 gap-4 md:gap-8 text-center sm:text-left">
                  <div>
                    <span className="text-3xl md:text-4xl font-bold text-[#1A1C19] block mb-1">10+</span>
                    <span className="text-[9px] md:text-[10px] uppercase font-bold tracking-widest text-[#6B7E6F]">Anos de <br/>Experiência</span>
                  </div>
                  <div>
                    <span className="text-3xl md:text-4xl font-bold text-[#1A1C19] block mb-1">2k+</span>
                    <span className="text-[9px] md:text-[10px] uppercase font-bold tracking-widest text-[#6B7E6F]">Vidas <br/>Transformadas</span>
                  </div>
               </div>
               <Button className="w-full sm:w-auto">Agendar pelo WhatsApp</Button>
            </div>
            <div className="flex-1 relative flex flex-col justify-center w-full max-w-lg mx-auto">
               <div className="absolute inset-0 bg-[#87A481] rounded-full scale-105 opacity-10 blur-3xl" />
               <div className="relative w-full aspect-[4/5] lg:aspect-square lg:h-[600px] flex items-center">
                 <img 
                   src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2670&auto=format&fit=crop" 
                   alt="Dr Gustavo Cox Nutricionista"
                   className="rounded-[30px] md:rounded-[60px] w-full h-full object-cover shadow-2xl relative z-10 hover:rotate-1 transition-transform duration-500 border-4 md:border-8 border-white"
                 />
                 <div className="absolute -bottom-4 -right-4 w-24 h-24 md:-bottom-8 md:-right-8 lg:-bottom-10 lg:-right-10 w-24 h-24 md:w-40 md:h-40 bg-[#87A481] rounded-full flex items-center justify-center text-[#FDFCF8] font-black text-4xl md:text-6xl shadow-2xl z-20 transition-transform hover:scale-110">
                   C.
                 </div>
               </div>
            </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1C19] text-white pt-32 pb-12 px-6 md:px-12 rounded-t-[60px] relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
            <div className="md:col-span-5 space-y-8">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white/10 rounded-sm flex items-center justify-center text-white">
                  <Leaf size={20} />
                </div>
                <span className="text-2xl font-black tracking-tighter">COX<span className="text-[#87A481]">.</span>ESTRATÉGIA</span>
              </div>
              <p className="text-white/40 text-sm leading-relaxed max-w-sm font-medium">
                Unindo ciência, praticidade e humanidade para transformar a relação de jovens adultos com a alimentação e performance.
              </p>
              <div className="flex gap-4">
                {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                  <div key={i} className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#87A481] hover:text-[#1A1C19] transition-all cursor-pointer border border-white/5 group">
                    <Icon size={20} className="group-hover:scale-110 transition-transform" />
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-2">
              <h5 className="font-bold text-xs mb-8 uppercase tracking-[0.2em] text-[#87A481]">Menu</h5>
              <ul className="space-y-4 text-white/40 text-xs font-bold">
                 <li><a href="#home" className="hover:text-white transition-all">Página Inicial</a></li>
                 <li><a href="#para-quem" className="hover:text-white transition-all">Público</a></li>
                 <li><a href="#metodo" className="hover:text-white transition-all">Método</a></li>
                 <li><a href="#depoimentos" className="hover:text-white transition-all">Resultados</a></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h5 className="font-bold text-xs mb-8 uppercase tracking-[0.2em] text-[#87A481]">Onde Estamos</h5>
              <p className="text-white/40 text-xs flex gap-4 leading-relaxed font-medium">
                Atendimento presencial em Curitiba - PR e suporte global via consultoria online personalizada.
              </p>
            </div>

            <div className="md:col-span-3">
              <h5 className="font-bold text-xs mb-8 uppercase tracking-[0.2em] text-[#87A481]">Contato Direto</h5>
              <ul className="space-y-6 text-white/40 text-xs font-bold">
                 <li className="flex gap-4 items-center">
                   <Mail size={16} className="text-[#87A481]" />
                   contato@gustavocox.com.br
                 </li>
                 <li className="flex gap-4 items-center">
                   <Phone size={16} className="text-[#87A481]" />
                   +55 (41) 99999-9999
                 </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-[0.3em] text-white/20">
             <p>© 2026 GUSTAVO COX. NUTRIÇÃO ESTRATÉGICA.</p>
             <div className="flex gap-8">
                <span className="hover:text-white transition-colors cursor-pointer">POLÍTICA DE PRIVACIDADE</span>
                <span className="hover:text-white transition-colors cursor-pointer">TERMOS DE USO</span>
             </div>
          </div>
        </div>
      </footer>

      {/* Mobile Navbar Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-[#FDFCF8] z-[60] flex flex-col items-center justify-center p-12 gap-10"
          >
            <button className="absolute top-10 right-10 text-[#506750]" onClick={() => setIsMenuOpen(false)}>
              <X size={40} />
            </button>
            <div className="text-3xl font-black tracking-tighter text-[#506750]">COX<span className="text-[#87A481]">.</span>ESTRATÉGIA</div>
            <nav className="flex flex-col items-center gap-8 text-xl font-bold uppercase tracking-tighter text-[#506750]">
               <a href="#home" onClick={() => setIsMenuOpen(false)}>Início</a>
               <a href="#para-quem" onClick={() => setIsMenuOpen(false)}>Para quem?</a>
               <a href="#metodo" onClick={() => setIsMenuOpen(false)}>Método</a>
               <a href="#depoimentos" onClick={() => setIsMenuOpen(false)}>Resultados</a>
            </nav>
            <Button onClick={() => setIsMenuOpen(false)} className="w-full">Já Sou Aluno</Button>
            <Button onClick={() => setIsMenuOpen(false)} variant="outline" className="w-full">Agendar Consulta</Button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .animate-marquee-slow {
          animation: marquee 50s linear infinite;
        }
        .animate-marquee-slow:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
