import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Zap, 
  MessageSquare, 
  CheckCircle2, 
  XCircle, 
  BookOpen, 
  Lock, 
  Smartphone, 
  BrainCircuit, 
  ArrowDown,
  AlertTriangle,
  Users,
  X,
  Star,
  Quote,
  ChevronDown,
  ShieldCheck,
  HelpCircle
} from 'lucide-react';
import { Button } from './components/Button';
import { Section } from './components/Section';

const PurchaseNotification: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [name, setName] = useState('');
  
  const firstNames = [
    "Ana", "Bruno", "Carla", "Daniel", "Eduardo", "Fernanda", "Gabriel", "Helena", 
    "Igor", "Juliana", "Lucas", "Mariana", "Nicolas", "Olivia", "Paulo", "Rafaela", 
    "Samuel", "Tatiana", "Vitor", "Yasmin", "João", "Pedro", "Amanda", "Camila", 
    "Rodrigo", "Larissa", "Thiago", "Beatriz", "Gustavo", "Leticia", "Marcelo", "Renata"
  ];
  const lastNames = [
    "Silva", "Santos", "Oliveira", "Souza", "Pereira", "Lima", "Carvalho", "Ferreira", 
    "Ribeiro", "Almeida", "Costa", "Gomes", "Martins", "Araujo", "Barbosa", "Cardoso", 
    "Teixeira", "Mendes", "Nunes", "Rocha", "Dias", "Moreira"
  ];

  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout>;

    const show = () => {
      const randomFirst = firstNames[Math.floor(Math.random() * firstNames.length)];
      const randomLast = lastNames[Math.floor(Math.random() * lastNames.length)];
      setName(`${randomFirst} ${randomLast}`);
      setVisible(true);
      
      hideTimer = setTimeout(() => {
        setVisible(false);
      }, 4000); // Visible for 4 seconds
    };

    // Cycle loop: Show for 4s, Wait 5s, Repeat. Total cycle approx 9s.
    const intervalId = setInterval(() => {
        show();
    }, 9000); 

    // Initial show
    const initialTimer = setTimeout(() => {
        show();
    }, 3000);

    return () => {
      clearInterval(intervalId);
      clearTimeout(initialTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
     <div className="fixed bottom-4 left-4 right-4 sm:right-auto sm:w-auto z-[90] pointer-events-none">
      <div className="bg-white/95 backdrop-blur-sm border-l-4 border-brand-success shadow-2xl rounded-r-lg p-4 flex items-center gap-3 animate-in slide-in-from-bottom-4 fade-in duration-500 ring-1 ring-black/5">
        <div className="bg-green-100 rounded-full p-2 shrink-0">
          <CheckCircle2 className="w-5 h-5 text-brand-success" />
        </div>
        <div>
          <p className="text-sm font-bold text-slate-800">{name}</p>
          <p className="text-xs text-slate-500 font-medium">Comprou o Resposta Pronta agora</p>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [todayDate, setTodayDate] = useState('');
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  useEffect(() => {
    // Get current date in Brasilia time
    const date = new Date().toLocaleDateString('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
    setTodayDate(date);
  }, []);

  const scrollToCheckout = () => {
    // In a real app, this would scroll to a specific ID or redirect
    const element = document.getElementById('pricing');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBasicClick = () => {
    setShowUpgradeModal(true);
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "O acesso é imediato?",
      answer: "Sim. Assim que seu pagamento for aprovado (Cartão ou PIX), você recebe automaticamente um email com o link para baixar todo o material e os bônus."
    },
    {
      question: "É um curso com videoaulas?",
      answer: "Não. O Resposta Pronta foi criado para ser um manual de campo. Você recebe o material em texto (PDF e Versão Mobile) para consultar rápido. Ninguém quer assistir uma aula de 30 minutos na hora que precisa dar uma resposta rápida."
    },
    {
      question: "Funciona no meu celular?",
      answer: "Perfeitamente. Criamos uma versão diagramada na vertical, específica para a tela do celular. Você pode salvar no seu aplicativo de livros ou arquivos e consultar discretamente em segundos."
    },
    {
      question: "Serve para ambiente de trabalho?",
      answer: "Sim. Temos um módulo inteiro dedicado a situações corporativas: como dizer não para o chefe, como cobrar prazos, como responder colegas folgados e como se posicionar em reuniões."
    },
    {
      question: "E se eu achar que não é para mim?",
      answer: "Você está protegido pela nossa garantia de 7 dias. Se você ler o material e achar que não vale a pena, nós devolvemos 100% do seu dinheiro. Sem perguntas."
    }
  ];

  return (
    <div className="min-h-screen font-sans text-brand-primary">
      
      {/* Notifications */}
      <PurchaseNotification />

      {/* HERO_SECTION */}
      <div className="bg-brand-dark text-white pt-0 pb-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        
        {/* Urgency Ribbon */}
        <div className="bg-yellow-400 text-brand-dark py-3 px-4 font-bold text-sm md:text-base -mx-4 sm:-mx-6 lg:-mx-8 shadow-md relative z-20 mb-8">
           <div className="flex justify-center items-center gap-2 uppercase tracking-wide animate-pulse-gentle">
             <AlertTriangle className="w-5 h-5 fill-brand-dark text-yellow-400" />
             <span>ESSA OFERTA ACABA HOJE! {todayDate}</span>
             <AlertTriangle className="w-5 h-5 fill-brand-dark text-yellow-400" />
           </div>
        </div>

        <div className="max-w-3xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 leading-tight">
            A Resposta Certa, <span className="text-blue-400">Na Hora Certa.</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-6 max-w-2xl mx-auto font-light">
            <span className="text-yellow-400 font-bold">+240 Frases Inteligentes</span> para você nunca mais engolir sapo ou travar em uma conversa difícil.
          </p>
          
          {/* Mockup Image */}
          <div className="mb-6 flex justify-center">
             <img 
               src="https://res.cloudinary.com/dvg6hojfs/image/upload/v1768794114/ChatGPT_Image_17_de_jan._de_2026__18_53_15-removebg_do0bwd.png" 
               alt="Resposta Pronta Mockup" 
               className="w-full max-w-lg h-auto drop-shadow-2xl"
             />
          </div>
          
          <div className="flex flex-col gap-3 justify-center items-center">
            <Button onClick={scrollToCheckout} className="w-full md:w-auto md:min-w-[300px] text-xl animate-pulse-glow border-2 border-white/20">
              Quero Ter Resposta Pra Tudo
            </Button>
            <p className="text-sm text-slate-400 flex items-center gap-1 mt-1">
              <Lock className="w-3 h-3" /> Compra segura e acesso vitalício
            </p>

            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/10 mt-4 inline-block">
              <p className="text-lg font-medium text-white flex items-center gap-2 justify-center">
                <Zap className="text-yellow-400 w-5 h-5 fill-current" />
                "Não é falta de coragem. É falta de frase."
              </p>
            </div>
          </div>
        </div>
        
        {/* Background Pattern */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-blue-500 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-purple-500 rounded-full blur-[100px]"></div>
        </div>
      </div>

      {/* SECTION_01_DOR (Pain) */}
      <Section className="bg-white">
        <h2 className="text-3xl font-bold text-center mb-12">
          Você já passou por isso?
        </h2>
        <div className="space-y-6">
          {[
            "Alguém faz uma piada de mau gosto e você só sorri sem graça.",
            "No meio de uma discussão, sua mente fica em branco e você gagueja.",
            "Horas depois, no banho, você pensa: 'Eu deveria ter dito ISSO!'.",
            "Você engole desaforos para 'não perder a classe', mas fica remoendo a raiva depois."
          ].map((item, index) => (
            <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-slate-50 border border-slate-100">
              <XCircle className="w-6 h-6 text-red-500 shrink-0 mt-1" />
              <p className="text-lg text-slate-700 font-medium">{item}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* SECTION_02_REFRAME */}
      <Section className="bg-slate-100 border-y border-slate-200">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4 text-brand-primary">
            A culpa não é sua. É o "Delay Mental".
          </h3>
          <p className="text-lg text-slate-600 mb-6 leading-relaxed">
            Quando somos confrontados, nosso cérebro entra em modo de defesa. A parte lógica desliga e a emocional assume. É por isso que você trava.
          </p>
          <p className="text-lg text-slate-600 font-medium">
            Você não precisa ser mais rápido ou agressivo. <br/>
            <span className="text-brand-accent font-bold">Você só precisa ter o script pronto na cabeça.</span>
          </p>
        </div>
      </Section>

      {/* SECTION_03_SOLUCAO */}
      <Section className="bg-brand-primary" dark>
        <div className="text-center mb-10">
          <span className="text-blue-400 font-bold tracking-wider uppercase text-sm">Apresentando</span>
          <h2 className="text-4xl md:text-5xl font-extrabold mt-2 mb-6 text-white">
            Resposta Pronta
          </h2>
          <p className="text-xl text-slate-300">
            O arsenal digital que coloca as palavras certas na sua boca.
          </p>
        </div>
        
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-8 backdrop-blur-sm">
          <p className="text-lg mb-4 text-white">
            <span className="font-bold text-blue-400">O que é:</span> Um banco consultável de frases testadas para encerrar discussões, impor limites e responder grosserias com elegância.
          </p>
          <div className="h-px bg-white/10 my-4"></div>
          <p className="text-lg text-white">
            <span className="font-bold text-red-400">O que NÃO é:</span> Um curso teórico de oratória chato ou técnicas de manipulação agressivas.
          </p>
        </div>
      </Section>

      {/* SECTION_05_USO_REAL */}
      <Section className="bg-slate-50">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-6">Como funciona no dia a dia?</h2>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0 text-blue-700 font-bold">1</div>
                <div>
                  <h4 className="font-bold text-lg">Leia uma vez</h4>
                  <p className="text-slate-600">Passe os olhos pelo banco de frases. Só de ler, seu cérebro já armazena padrões.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0 text-blue-700 font-bold">2</div>
                <div>
                  <h4 className="font-bold text-lg">Situação de Tensão</h4>
                  <p className="text-slate-600">Alguém é rude. Em vez de travar, o "gatilho" da frase vem à mente.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0 text-blue-700 font-bold">3</div>
                <div>
                  <h4 className="font-bold text-lg">Resposta Natural</h4>
                  <p className="text-slate-600">Você responde. Não soa robótico porque as frases são baseadas em linguagem natural.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="flex-1 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 rotate-1 md:rotate-2">
            <div className="flex items-center gap-2 mb-4 border-b pb-4">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <div className="space-y-4 font-mono text-sm">
              <p className="text-slate-400 text-xs">Ataque:</p>
              <div className="bg-red-50 text-red-800 p-3 rounded-lg rounded-tl-none inline-block">
                "Nossa, essa roupa não ficou boa em você."
              </div>
              <p className="text-slate-400 text-xs text-right">Resposta Pronta:</p>
              <div className="bg-blue-50 text-blue-900 p-3 rounded-lg rounded-tr-none ml-auto inline-block border border-blue-100">
                "Que curioso você se sentir à vontade para comentar isso em voz alta."
              </div>
              <p className="text-center text-xs text-slate-400 mt-2 italic">Resultado: Silêncio constrangedor para o outro lado.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* SECTION_06_CONTEUDO */}
      <Section className="bg-slate-50 border-y border-slate-200">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold mb-4 text-blue-600">O que você vai receber</h2>
        </div>

        {/* Format Banner */}
        <div className="bg-white p-4 rounded-xl border border-blue-100 shadow-sm flex items-center justify-center gap-3 mb-10 max-w-2xl mx-auto">
          <Smartphone className="w-6 h-6 text-blue-600" />
          <span className="text-slate-700 font-medium">Formato <span className="font-bold text-blue-700">100% Digital (PDF)</span> otimizado para celular.</span>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          
          {/* Module 1 - Highlighted */}
          <div className="bg-white rounded-2xl p-6 border-2 border-green-500 shadow-lg relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
            <div className="absolute top-0 right-0 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">CORE</div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-600 transition-colors duration-300">
              <MessageSquare className="w-6 h-6 text-green-600 group-hover:text-white transition-colors" />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Módulo 1</span>
            <h3 className="text-xl font-bold text-slate-900 mb-3">+240 Respostas Prontas</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Dezenas de scripts prontos para usar: parentes intrometidos, chefes abusivos, piadas preconceituosas e interrupções. É ler e falar.
            </p>
          </div>

          {/* Module 2 */}
          <div className="bg-white rounded-2xl p-6 border border-blue-500 shadow-sm hover:border-blue-600 transition-colors duration-300">
            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <Lock className="w-6 h-6 text-slate-600" />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Módulo 2</span>
            <h3 className="text-xl font-bold text-slate-900 mb-3">O Erro que Faz Você Travar</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Entenda a mecânica biológica por trás do "branco" na hora da discussão e aprenda o hack mental para desbloquear a fala em segundos.
            </p>
          </div>

          {/* Module 3 */}
          <div className="bg-white rounded-2xl p-6 border border-blue-500 shadow-sm hover:border-blue-600 transition-colors duration-300">
             <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-yellow-600" />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Módulo 3</span>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Como Adaptar Sem Pensar</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              A técnica do "Camaleão": como pegar qualquer frase do banco e ajustar instantaneamente para o seu tom de voz natural sem soar robótico.
            </p>
          </div>

        </div>
      </Section>

      {/* SECTION_07_BONUS */}
      <Section className="bg-brand-dark text-white" dark>
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-12 text-yellow-400 animate-pulse-text flex items-center justify-center gap-3 tracking-wide">
          BÔNUS EXCLUSIVOS 🎁
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Frases Anti-Silêncio",
              desc: "O que dizer quando você precisa ganhar tempo para pensar sem parecer inseguro.",
              img: "https://res.cloudinary.com/dvg6hojfs/image/upload/v1768792164/ChatGPT_Image_18_de_jan._de_2026__23_55_26-removebg_mlfwiz.png"
            },
            {
              title: "Guia do Tom Certo",
              desc: "Como entregar a resposta. A mesma frase pode ser uma piada ou um ultimato dependendo da entonação.",
              img: "https://res.cloudinary.com/dvg6hojfs/image/upload/v1768793987/ChatGPT_Image_19_de_jan._de_2026_00_39_23_tdjidu.png"
            },
            {
              title: "Checklist Mental",
              desc: "3 perguntas para se fazer em 1 segundo antes de responder qualquer coisa.",
              img: "https://res.cloudinary.com/dvg6hojfs/image/upload/v1768792327/Escolha_a_frase_certa_rapidamente_ji16is.png"
            }
          ].map((bonus, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-xl hover:bg-white/10 transition-colors flex flex-col items-center text-center">
              <span className="bg-brand-success text-xs font-bold px-2 py-1 rounded text-white mb-3 inline-block">BÔNUS #{i+1}</span>
              
              {bonus.img && (
                <div className="flex justify-center mb-4">
                  <img 
                    src={bonus.img} 
                    alt={bonus.title} 
                    className={`rounded-lg shadow-lg w-full h-auto ${i === 2 ? 'max-w-[150px]' : 'max-w-[200px]'}`} 
                  />
                </div>
              )}

              <h3 className="font-bold text-xl mb-3 text-yellow-400">{bonus.title}</h3>
              <p className="text-slate-300 text-sm">{bonus.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* SECTION_08_RESULTADOS */}
      <Section className="bg-white">
        <h2 className="text-3xl font-bold text-center mb-10">O que vai mudar?</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            "Você vai parar de levar desaforo para casa.",
            "Vai ganhar respeito instantâneo de colegas e familiares.",
            "Vai se sentir no controle da conversa, não uma vítima dela.",
            "Vai eliminar a ansiedade pós-conflito."
          ].map((result, i) => (
            <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg">
              <CheckCircle2 className="w-5 h-5 text-brand-success shrink-0" />
              <span className="font-medium text-slate-800">{result}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* SECTION_09_PARA_QUEM */}
      <Section className="bg-slate-100">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6 text-brand-primary">Para quem É:</h3>
            <ul className="space-y-3">
              {[
                "Pessoas introvertidas que querem se impor.",
                "Profissionais que lidam com clientes ou chefes difíceis.",
                "Quem sofre com 'brincadeirinhas' passivo-agressivas."
              ].map((item, i) => (
                <li key={i} className="flex gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-6 text-slate-500">Para quem NÃO é:</h3>
            <ul className="space-y-3">
              {[
                "Quem quer humilhar os outros gratuitamente.",
                "Quem procura 'lacrar' na internet.",
                "Quem não tem intenção de manter relacionamentos saudáveis."
              ].map((item, i) => (
                <li key={i} className="flex gap-2">
                  <XCircle className="w-5 h-5 text-red-400 shrink-0" />
                  <span className="text-slate-500">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* SECTION_10_DEPOIMENTOS */}
      <Section className="bg-white border-t border-slate-100">
        <div className="text-center max-w-2xl mx-auto mb-12">
           <div className="flex justify-center mb-4">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />)}
           </div>
           <h2 className="text-3xl font-bold mb-4">Quem usou, aprovou</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              name: "Mariana Costa",
              role: "Analista de RH",
              quote: "Eu sempre travava quando meu chefe era sarcástico. Hoje respondi com classe e ele ficou sem chão. Sensação incrível.",
              img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces"
            },
            {
              name: "Carlos Eduardo",
              role: "Vendas",
              quote: "Simples e direto. Não precisa decorar teoria, é ler e usar. Me ajudou muito no almoço de família domingo.",
              img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces"
            },
            {
              name: "Fernanda Lima",
              role: "Estudante",
              quote: "Achava que era besteira, mas funciona mesmo. A frase certa na hora certa muda completamente como te olham.",
              img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=faces"
            },
            {
              name: "Roberto Alves",
              role: "Engenheiro",
              quote: "Vale muito mais do que custa. Parei de ficar remoendo brigas no banho, agora resolvo na hora.",
              img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces"
            }
          ].map((t, i) => (
            <div key={i} className="bg-slate-50 p-6 rounded-xl border border-slate-100 flex gap-4 items-start hover:shadow-md transition-shadow">
               <img 
                  src={t.img} 
                  alt={t.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm shrink-0" 
               />
               <div>
                  <div className="flex gap-1 mb-2">
                     {[1,2,3,4,5].map(star => <Star key={star} className="w-3 h-3 text-yellow-400 fill-current" />)}
                  </div>
                  <p className="text-slate-700 text-sm italic mb-3 leading-relaxed">
                    "{t.quote}"
                  </p>
                  <div>
                    <p className="font-bold text-brand-primary text-sm">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </Section>

      {/* SECTION_11_CTA (Dual Cards) */}
      <Section id="pricing" className="bg-slate-50 border-t border-slate-200">
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto align-stretch">
          
          {/* BASIC CARD */}
          <div className="bg-white shadow-lg rounded-2xl overflow-hidden border border-slate-200 flex flex-col opacity-90 hover:opacity-100 transition-opacity">
            <div className="bg-slate-200 p-6 text-center text-slate-700">
              <h3 className="text-xl font-bold">Oferta Básica</h3>
            </div>
            <div className="p-8 flex-grow flex flex-col">
              <div className="text-center mb-6">
                 <div className="flex justify-center items-baseline gap-1">
                  <span className="text-sm text-slate-600">R$</span>
                  <span className="text-4xl font-bold text-slate-700">19</span>
                  <span className="text-sm text-slate-600">,90</span>
                </div>
              </div>
              
              <ul className="space-y-3 mb-8 flex-grow">
                <li className="flex gap-2 items-start">
                   <CheckCircle2 className="w-5 h-5 text-brand-success shrink-0" />
                   <span className="text-brand-success font-bold">+240 Scripts de Resposta Prontas</span>
                </li>
                 <li className="flex gap-2 items-start text-red-400 line-through decoration-red-400">
                   <XCircle className="w-5 h-5 text-red-400 shrink-0" />
                   <span>Bônus 1: Frases Anti-Silêncio</span>
                </li>
                <li className="flex gap-2 items-start text-red-400 line-through decoration-red-400">
                   <XCircle className="w-5 h-5 text-red-400 shrink-0" />
                   <span>Bônus 2: Tom Certo</span>
                </li>
                 <li className="flex gap-2 items-start text-red-400 line-through decoration-red-400">
                   <XCircle className="w-5 h-5 text-red-400 shrink-0" />
                   <span>Bônus 3: Checklist Mental</span>
                </li>
              </ul>

              <Button fullWidth onClick={handleBasicClick} variant="secondary" className="mb-4">
                QUERO O BÁSICO
              </Button>
              
              <div className="text-center bg-yellow-50 p-4 rounded border border-yellow-200">
                <p className="text-sm text-slate-800 font-bold flex flex-col items-center gap-2 leading-relaxed">
                  <span>⚠️ Atenção: A oferta abaixo tem muito mais vantagens e é a mais recomendada.</span>
                  <ArrowDown className="w-5 h-5 animate-bounce" />
                </p>
              </div>
            </div>
          </div>

          {/* PREMIUM CARD */}
          <div className="bg-white shadow-2xl rounded-2xl overflow-hidden border-2 border-blue-500 relative transform md:-translate-y-4 z-10 flex flex-col">
            
            {/* BADGE */}
            <div className="absolute -top-0 left-1/2 -translate-x-1/2">
                <div className="bg-blue-600 text-white px-4 py-1 rounded-b-lg shadow-md font-bold text-sm tracking-wider uppercase">
                  O Mais Escolhido!
                </div>
            </div>

            <div className="bg-brand-primary p-6 pt-10 text-center text-white">
              <h3 className="text-2xl font-bold">Oferta Premium</h3>
              <p className="text-blue-200 text-sm">Pacote Completo</p>
            </div>
            <div className="p-8 flex-grow flex flex-col">
              <div className="text-center mb-2">
                <p className="text-slate-400 line-through text-lg">De R$ 97,00</p>
                <div className="flex justify-center items-baseline gap-1">
                  <span className="text-sm text-slate-600">Por apenas R$</span>
                  <span className="text-5xl font-extrabold text-brand-primary">29</span>
                  <span className="text-sm text-slate-600">,90</span>
                </div>
              </div>

               {/* Social Proof */}
              <div className="flex justify-center items-center gap-2 mb-6 bg-green-50 py-1 px-3 rounded-full border border-green-100 mx-auto w-max">
                <Users className="w-4 h-4 text-green-600" />
                <span className="text-xs font-bold text-green-700">+1.416 pessoas compraram</span>
              </div>
              
              <ul className="space-y-3 mb-8 flex-grow">
                 <li className="flex gap-2 items-start">
                   <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                   <span className="text-slate-800 font-bold">+240 Scripts de Resposta Prontas</span>
                </li>
                <li className="flex gap-2 items-start">
                   <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                   <span className="text-slate-700">Bônus 1: Frases Anti-Silêncio</span>
                </li>
                <li className="flex gap-2 items-start">
                   <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                   <span className="text-slate-700">Bônus 2: Tom Certo</span>
                </li>
                 <li className="flex gap-2 items-start">
                   <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                   <span className="text-slate-700">Bônus 3: Checklist Mental</span>
                </li>
                 <li className="flex gap-2 items-start">
                   <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                   <span className="text-slate-700">Acesso Vitalício</span>
                </li>
                 <li className="flex gap-2 items-start">
                   <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                   <span className="text-slate-700">Garantia de 7 dias</span>
                </li>
              </ul>

              <Button fullWidth onClick={scrollToCheckout} className="mb-4 text-lg shadow-xl shadow-green-500/20">
                SIM, QUERO O PACOTE PREMIUM
              </Button>
              
               <div className="flex justify-center gap-4 grayscale opacity-60">
                <div className="flex items-center gap-1 text-xs"><Lock className="w-3 h-3"/> Compra 100% Segura</div>
              </div>
            </div>
          </div>

        </div>
      </Section>
      
      {/* SECTION_FAQ */}
      <Section className="bg-white">
        <h2 className="text-3xl font-bold text-center mb-10 flex items-center justify-center gap-2">
          <HelpCircle className="w-8 h-8 text-brand-primary" /> Perguntas Frequentes
        </h2>
        <div className="max-w-2xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-slate-200 rounded-lg overflow-hidden">
              <button 
                onClick={() => toggleFaq(index)}
                className="w-full text-left p-4 flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition-colors"
              >
                <span className="font-bold text-brand-primary">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-slate-500 transition-transform duration-200 ${openFaqIndex === index ? 'rotate-180' : ''}`} 
                />
              </button>
              {openFaqIndex === index && (
                <div className="p-4 bg-white border-t border-slate-200 text-slate-600 animate-in slide-in-from-top-2 duration-200">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </Section>
      
      {/* SECTION_GARANTIA */}
      <Section className="bg-slate-50 border-y border-slate-200">
        <div className="max-w-3xl mx-auto text-center">
           <ShieldCheck className="w-20 h-20 text-green-600 mx-auto mb-6" />
           <h2 className="text-3xl font-bold mb-4 text-brand-primary">
             Garantia Incondicional de 7 Dias
           </h2>
           <p className="text-lg text-slate-600 mb-6 leading-relaxed">
             O risco é todo meu. Se você adquirir o Resposta Pronta, usar as frases e não sentir que sua confiança aumentou, eu devolvo 100% do seu dinheiro. Basta um único email. Sem letras miúdas.
           </p>
           <div className="inline-block bg-white border border-green-200 rounded-lg px-6 py-3 shadow-sm">
             <p className="font-bold text-green-700 flex items-center gap-2">
               <CheckCircle2 className="w-5 h-5" /> Risco Zero para você
             </p>
           </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="bg-brand-dark text-white py-10 px-4 border-t border-white/10">
        <div className="max-w-2xl mx-auto text-center">
            <p className="text-slate-400 text-sm mb-6">
              <strong>Resposta Pronta</strong> &copy; {new Date().getFullYear()} - Todos os direitos reservados ao criador.
            </p>
            
            <div className="flex items-center justify-center gap-2 text-xs text-slate-400 bg-white/5 p-2 rounded border border-white/10 inline-flex">
              <AlertTriangle className="w-3 h-3 text-yellow-500" />
              <span>Pirataria é crime. A venda ilegal deste produto é proibida.</span>
            </div>
        </div>
      </footer>

      {/* UPGRADE POPUP MODAL */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-2xl w-full max-w-lg relative animate-in zoom-in-95 duration-300 shadow-2xl overflow-hidden">
            
            {/* Modal Header */}
            <div className="bg-yellow-400 p-4 text-brand-primary text-center relative">
               <button 
                onClick={() => setShowUpgradeModal(false)} 
                className="absolute top-1/2 -translate-y-1/2 right-4 text-brand-primary/60 hover:text-brand-primary p-2"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="flex items-center justify-center gap-2 font-bold text-lg md:text-xl uppercase tracking-wider animate-pulse">
                <AlertTriangle className="w-6 h-6 fill-brand-primary text-yellow-400" />
                ESPERE! Oportunidade Única
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 md:p-8">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-slate-800 mb-2 leading-tight">
                  Parabéns! Você ganhou um desconto exclusivo
                </h3>
                <p className="text-slate-600">
                  Como agradecimento pelo seu interesse, liberamos o <strong>Plano Premium Completo</strong> por um valor especial. <span className="text-red-500 font-bold block mt-1">⚠️ Essa oferta expira ao fechar esta janela.</span>
                </p>
              </div>

              {/* Comparison Box */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-6">
                <div className="flex justify-between items-center border-b border-slate-200 pb-3 mb-3">
                  <span className="text-sm text-slate-500">De: <span className="line-through">R$ 29,90</span></span>
                  <div className="flex items-baseline gap-1 text-green-600">
                    <span className="text-sm font-bold">POR:</span>
                    <span className="text-3xl font-extrabold">R$ 24,00</span>
                  </div>
                </div>
                
                <ul className="space-y-2">
                  <li className="flex gap-2 items-center text-sm font-medium text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-green-500" /> 
                    <span>+240 Frases Inteligentes</span>
                  </li>
                   <li className="flex gap-2 items-center text-sm font-medium text-slate-700 bg-yellow-100/50 -mx-2 px-2 py-1 rounded">
                    <CheckCircle2 className="w-4 h-4 text-green-500" /> 
                    <span className="font-bold text-slate-900">Bônus: Checklist Mental + Tom Certo</span>
                  </li>
                  <li className="flex gap-2 items-center text-sm font-medium text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-green-500" /> 
                    <span>Acesso Vitalício + Garantia</span>
                  </li>
                </ul>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <Button fullWidth className="text-lg py-4 shadow-xl shadow-green-500/20 animate-pulse-glow" onClick={scrollToCheckout}>
                  SIM! QUERO TUDO POR R$ 24,00
                </Button>
                
                <button 
                  onClick={() => setShowUpgradeModal(false)}
                  className="w-full py-3 text-sm font-semibold text-slate-500 hover:text-slate-700 bg-[#fdfbf7] hover:bg-slate-50 border border-slate-200 rounded-lg transition-all duration-200"
                >
                  Não, obrigado. Prefiro ficar sem os bônus e pagar R$ 19,90.
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default App;