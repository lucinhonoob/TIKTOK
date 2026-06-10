import { useState, useEffect, useRef } from "react";
import {
  Sparkles,
  Cpu,
  Check,
  Zap,
  Flame,
  Clock,
  Lock,
  Layers,
  Volume2,
  Play,
  Pause,
  Plus,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  QrCode,
  Shield,
  TrendingUp,
  Copy,
  CheckCircle,
  Sliders,
  X,
  ShoppingCart,
  Tv,
  Users,
  Smartphone,
  Eye,
  Gift,
  Share2,
  ThumbsUp,
  Award,
  BookOpen
} from "lucide-react";

// Interactive Faq interface
interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export default function App() {
  // Conversão / Live state
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentWidget, setCurrentWidget] = useState<"pix" | "gift" | "clone">("pix");
  const [salesCounter, setSalesCounter] = useState<number>(312);
  const [viewerCount, setViewerCount] = useState<number>(1429);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Live Simulated Alerts
  const [liveAlerts, setLiveAlerts] = useState<Array<{ id: number; text: string; sub: string; amount?: string; icon: string }>>([
    { id: 1, text: "Felipe S. enviou um Presente de IA", sub: "Disparou efeito de voz sintética do clone!", icon: "gift" }
  ]);

  // Order Bump Active states
  const [orderBumpSelected, setOrderBumpSelected] = useState<boolean>(false);
  const basePrice = 197.0;
  const bumpPrice = 47.0;
  const totalPrice = orderBumpSelected ? basePrice + bumpPrice : basePrice;

  // Checkout modal Simulation
  const [showCheckout, setShowCheckout] = useState<boolean>(false);
  const [pixCopied, setPixCopied] = useState<boolean>(false);
  const [countdownMinutes, setCountdownMinutes] = useState<number>(15);
  const [countdownSeconds, setCountdownSeconds] = useState<number>(0);
  const [checkoutStep, setCheckoutStep] = useState<"billing" | "payment">("billing");
  
  // Checkout custom inputs for realistic CRO validation
  const [customerName, setCustomerName] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");

  // Simulated live-selling notifications
  const [fomoNotification, setFomoNotification] = useState<{ id: number; text: string; active: boolean }>({
    id: 0,
    text: "",
    active: false,
  });

  // Interactive Live Screen view selector for demonstrating features
  const [demoNiche, setDemoNiche] = useState<"Moda" | "Suplementos" | "E-commerce" | "Infoprodutores">("Moda");
  const [customClonePrompt, setCustomClonePrompt] = useState<string>(
    "A IA lê as objeções de estoque e responde imediatamente com a nossa voz clonada: 'Estoque de Curitiba está esgotando, últimas 3 peças do tamanho M com frete grátis liberadas!'"
  );

  // Update clone custom instructions dynamically to show off CRO logic
  useEffect(() => {
    if (demoNiche === "Moda") {
      setCustomClonePrompt("A IA clona sua voz e gesticula: 'Meninas! O casaco puffer preto que eu estou usando está nas últimas 4 unidades no link número 1 da sacolinha!'");
    } else if (demoNiche === "Suplementos") {
      setCustomClonePrompt("O clone de voz sintetizada anuncia: 'Se você quer acelerar seus resultados de definição, use o código SHOPTK para ganhar 20% de desconto hoje!'");
    } else if (demoNiche === "E-commerce") {
      setCustomClonePrompt("A IA responde ao chat ao vivo: 'Douglas, enviamos o seu item em menos de 24 horas! Código de rastreamento direto no WhatsApp!'");
    } else {
      setCustomClonePrompt("O avatar replica: 'O acesso vitalício inclui atualizações semanais e 4 bônus exclusivos de tráfego orgânico. O link está na tela!'");
    }
  }, [demoNiche]);

  // Countdown clock simulator
  useEffect(() => {
    const timer = setInterval(() => {
      if (countdownSeconds > 0) {
        setCountdownSeconds(countdownSeconds - 1);
      } else if (countdownMinutes > 0) {
        setCountdownMinutes(countdownMinutes - 1);
        setCountdownSeconds(59);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [countdownSeconds, countdownMinutes]);

  // Random simulation triggers for social proof
  useEffect(() => {
    const names = [
      "Jéssica Ramos", "Gustavo Costa", "Thais Moura", "Matheus Linhares", 
      "Gabriela Santos", "Renan Sales", "Priscila Alencar", "Lucas Silveira"
    ];
    
    // Alertas de live automáticos
    const alertTimer = setInterval(() => {
      const idx = Math.floor(Math.random() * names.length);
      const name = names[idx];
      const items = [
        { text: `${name} enviou Presente de IA`, sub: "Subiu 200 pontos no algoritmo!", icon: "gift" },
        { text: `${name} comprou o Acesso PRO`, sub: "Nova notificação de R$ 197 na tela!", icon: "pix" },
        { text: `${name} compartilhou a transmissão`, sub: "IA respondeu: 'Obrigado por apoiar!'", icon: "clone" }
      ];
      const randomItem = items[Math.floor(Math.random() * items.length)];
      
      const newAlert = {
        id: Date.now(),
        ...randomItem
      };

      setLiveAlerts((prev) => [newAlert, ...prev.slice(0, 3)]);
      
      if (randomItem.text.includes("comprou")) {
        setSalesCounter((prev) => prev + 1);
      }
    }, 8500);

    // Dynamic viewer count variance
    const viewerTimer = setInterval(() => {
      setViewerCount((prev) => {
        const change = Math.floor(Math.random() * 15) - 7;
        return Math.max(1300, prev + change);
      });
    }, 5000);

    // FOMO popup bottom-right
    const fomoTimer = setInterval(() => {
      const name = names[Math.floor(Math.random() * names.length)];
      const action = [
        "garantiu o bônus de ativação do TikTok Shop",
        "acessa o treinamento estratégico",
        "destravou a conta sem ter 2k seguidores",
        "gerou o primeiro clone de voz"
      ][Math.floor(Math.random() * 4)];

      setFomoNotification({
        id: Date.now(),
        text: `🔥 ${name} ${action}!`,
        active: true
      });

      setTimeout(() => {
        setFomoNotification((prev) => ({ ...prev, active: false }));
      }, 4500);

    }, 14000);

    return () => {
      clearInterval(alertTimer);
      clearInterval(viewerTimer);
      clearInterval(fomoTimer);
    };
  }, []);

  const triggerManualAction = (type: "pix" | "gift" | "clone") => {
    setCurrentWidget(type);
    const mockNames = ["Alexandre G.", "Camila M.", "Beto Silva", "Dra. Luciana"];
    const selectedName = mockNames[Math.floor(Math.random() * mockNames.length)];
    let text = "";
    let sub = "";

    if (type === "pix") {
      text = `⚡ PIX Recebido: ${selectedName}`;
      sub = "Disparou a notificação animada Magenta!";
      setSalesCounter((prev) => prev + 1);
    } else if (type === "gift") {
      text = `🎁 Presente do ${selectedName}`;
      sub = "Destaque visual ativado na live!";
    } else {
      text = `🗣️ Clone de IA respondendo ${selectedName}`;
      sub = "Transição instantânea na tela!";
    }

    const manualAlert = {
      id: Date.now(),
      text,
      sub,
      icon: type
    };

    setLiveAlerts((prev) => [manualAlert, ...prev.slice(0, 3)]);
  };

  const copyPixCode = () => {
    // Pix generated code
    const baseCode = "00020126580014BR.GOV.BCB.PIX0136ac5d61aa-fda3-4420-bff7-35b1d232ce6f5204000053039865405197.005802BR5925ShopCreator2K6009SaoPaulo62070503***6304CA3F";
    navigator.clipboard.writeText(baseCode);
    setPixCopied(true);
    setTimeout(() => setPixCopied(false), 3000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Faqs Array matching copywriting
  const faqs: FaqItem[] = [
    {
      id: 1,
      question: "Preciso mesmo ter menos de 2.000 seguidores para começar?",
      answer: "Sim, o Shop Creator 2K foi feito justamente para quem está começando do absoluto zero! Nós mostramos como você pode burlar as exigências tradicionais do TikTok de forma legal e rápida usando nosso processo automatizado de aceleração, permitindo que você comercialize e utilize os links do TikTok Shop imediatamente."
    },
    {
      id: 2,
      question: "Como funciona a Fábrica de Clones de Inteligência Artificial?",
      answer: "Você grava um áudio simples de 30 segundos pelo celular. Nosso sistema de IA processa a sua voz e gera seu clone biométrico com entonação natural. Depois disso, você digita qualquer texto promocional e a IA fala instantaneamente como se fosse você, permitindo criar dezenas de criativos e anúncios sem ter que aparecer ou gravar do zero todos os dias!"
    },
    {
      id: 3,
      question: "As notificações do OBS reduzem a velocidade da minha live?",
      answer: "Não! Desenvolvemos nossos widgets em CSS3 ultraleve puro e aceleração de hardware direta por GPU. O carregamento ocorre em milissegundos e não afeta o desempenho da sua placa de vídeo ou processador de transmissão."
    },
    {
      id: 4,
      question: "O acesso de R$ 197 é mensal ou taxa única?",
      answer: "Taxa única! Você garante acesso vitalício com direito a todas as futuras melhorias, novos clones de voz e templates de overlays neon cyberpunk sem nenhuma assinatura adicional."
    }
  ];

  return (
    <div id="landing-app" className="min-h-screen bg-[#0B0B0C] text-white font-sans selection:bg-[#FF007F] selection:text-white overflow-x-hidden relative">
      
      {/* Cyberpunk Top Neon Line */}
      <div id="cyber-top-strip" className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent absolute top-0 left-0 z-50"></div>

      {/* TOP FLOATING NOTIFICATION */}
      <div 
        id="fomo-banner"
        className={`fixed bottom-6 left-6 z-50 max-w-sm transition-all duration-500 ease-out transform ${
          fomoNotification.active ? "translate-y-0 opacity-100 scale-100" : "translate-y-8 opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <div className="bg-[#131316] border border-[#00F0FF]/40 rounded-lg p-3.5 shadow-[0_0_15px_rgba(0,240,255,0.15)] flex items-center space-x-2.5 backdrop-blur-md">
          <div className="relative">
            <span className="flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39FF14] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#39FF14]"></span>
            </span>
          </div>
          <p className="text-[11px] font-mono tracking-wide text-gray-200">
            {fomoNotification.text}
          </p>
        </div>
      </div>

      {/* 1. HEADER SECTION (Mobile-First responsive, sleek navbar with simple links, logo left, buy right) */}
      <header id="navbar" className="border-b border-[#1F1F24] py-4 px-4 sm:px-8 md:px-12 backdrop-blur-md bg-[#0B0B0C]/90 sticky top-0 z-40 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo component */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded bg-gradient-to-tr from-[#FF007F] to-[#00F0FF] flex items-center justify-center font-bold text-black text-sm tracking-tightest">
              S2
            </div>
            <div>
              <span className="font-display font-extrabold text-sm sm:text-base tracking-widest text-white inline-block">
                SHOP CREATOR <span className="text-[#00F0FF]">2K</span>
              </span>
              <span className="text-[8px] font-mono tracking-wider text-[#39FF14] block">
                [ IA: ONLINE_PRO ]
              </span>
            </div>
          </div>

          {/* Right Header Compact CTA Button */}
          <div className="flex items-center space-x-4">
            <span className="hidden md:inline text-[11px] font-mono text-gray-400">
              VAGAS COM DESCONTO: <span className="text-[#39FF14] font-bold">ATIVA</span>
            </span>
            <a 
              href="#checkout"
              className="bg-transparent border border-[#00F0FF] text-[#00F0FF] hover:bg-[#00F0FF]/10 text-[10px] sm:text-xs font-mono font-bold tracking-wider px-3.5 py-2 rounded transition-all duration-300 shadow-[0_0_8px_rgba(0,240,255,0.2)]"
            >
              QUERO ENTRAR
            </a>
          </div>
        </div>
      </header>

      {/* 2. DOBRA 1 (Foco Total no Celular / Hero Section) */}
      <main className="max-w-6xl mx-auto px-4 py-8 sm:py-12 md:py-16">
        
        {/* Upper alignment container */}
        <div id="hero-headlines" className="text-center space-y-4 max-w-3xl mx-auto">
          
          {/* Top ciano tag alert tag */}
          <div className="inline-block bg-[#131316] border border-[#00F0FF]/40 rounded px-3 py-1 animate-pulse">
            <span className="text-[10px] sm:text-xs font-mono font-bold tracking-wider text-[#00F0FF] uppercase">
              [ ALERTA: NOVA ATUALIZAÇÃO DO TIKTOK SHOP ]
            </span>
          </div>

          {/* Main heading <h1> */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight leading-none text-white animate-glitch pt-1">
            Shop Creator <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF007F] via-purple-500 to-[#00F0FF]">2K</span>
          </h1>

          {/* Subtitle <h2> */}
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-100 tracking-tight leading-snug">
            Domine o Algoritmo, Ative sua IA e Crie Lives Impossíveis de Serem Ignoradas.
          </h2>

          <p className="text-sm sm:text-base text-gray-400 leading-relaxed max-w-2xl mx-auto py-1">
            Chega de fazer lives para 3 pessoas e ficar travado na barreira dos seguidores. Use clones de IA com a sua voz e ferramentas de gamificação visual para transformar espectadores em compradores automáticos.
          </p>
        </div>

        {/* CONTAINER VSL RESPONSIVO with Aspect Ratio technique */}
        {/* VSL Aspect Ratio Box 16:9 */}
        <div id="vsl-content-wrapper" className="my-8 md:my-12 max-w-2xl mx-auto">
          <div className="bg-[#131316] rounded-xl overflow-hidden border-2 border-[#00F0FF]/40 shadow-[0_0_20px_rgba(0,240,255,0.15)] relative">
            
            {/* Aspect Ratio 16:9 Box container */}
            <div className="w-full relative pt-[56.25%] bg-[#08080A]">
              
              {/* Interactive Player layout simulation */}
              <div className="absolute inset-0 z-10 flex flex-col justify-between p-3 sm:p-5">
                
                {/* HUD overhead telemetry lines */}
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-1.5 bg-black/60 px-2 py-0.5 rounded text-[8px] sm:text-[10px] font-mono text-white">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse"></span>
                    <span>APRESENTAÇÃO_SISTEMA_IA_ACTIVE.MP4</span>
                  </div>
                  <div className="bg-[#FF007F]/10 border border-[#FF007F]/40 text-[#FF007F] px-2 py-0.5 rounded text-[8.5px] font-mono tracking-widest font-bold">
                    HD 1080P
                  </div>
                </div>

                {/* Central Play click interface */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  {isPlaying ? (
                    <div className="w-full h-full flex flex-col justify-between p-3 sm:p-4 bg-gradient-to-t from-black/80 via-transparent to-black/30">
                      
                      {/* Interactive Presentation Live Indicators */}
                      <div className="my-auto flex flex-col items-center text-center space-y-2">
                        {/* Dynamic pulsing play HUD */}
                        <div className="bg-black/80 border border-[#00F0FF]/40 rounded-lg p-3 max-w-xs backdrop-blur-sm shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                          <Cpu className="w-6 h-6 text-[#00F0FF] mx-auto animate-spin mb-1" />
                          <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00F0FF]">Clonagem Ativa</h4>
                          <p className="text-[10px] font-sans text-gray-300 mt-1">
                            Assista em tempo real como o robô gera anúncios falados contínuos com sua voz para destravar vendas.
                          </p>
                        </div>
                      </div>

                      {/* Bottom Overlay dynamic alert proof */}
                      <div className="w-full space-y-1.5 pt-4">
                        <div className="bg-black/80 rounded p-2 border border-[#39FF14]/30 flex items-center justify-between text-[9px] sm:text-xs">
                          <span className="text-[#39FF14] font-mono flex items-center">
                            <Zap className="w-3.5 h-3.5 mr-1" /> NOTIFICAÇÃO DO SISTEMA
                          </span>
                          <span className="text-gray-300 font-mono text-[9px] sm:text-[10px]">
                            LOTE PRO: {salesCounter} LICENÇAS DISPARADAS
                          </span>
                        </div>
                      </div>

                    </div>
                  ) : (
                    <button 
                      onClick={() => setIsPlaying(true)}
                      className="w-14 h-14 rounded-full bg-[#FF007F] hover:bg-[#FF007F]/90 text-white flex items-center justify-center font-bold focus:outline-none transition-all duration-300 transform hover:scale-110 shadow-[0_0_15px_rgba(255,0,127,0.5)] cursor-pointer"
                      aria-label="Play video"
                    >
                      <Play className="w-6 h-6 fill-white ml-1" />
                    </button>
                  )}
                </div>

                {/* Video backdrop loop embedded natively */}
                <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  className="absolute inset-0 w-full h-full object-cover -z-10 opacity-70"
                  style={{ willChange: "transform" }}
                >
                  <source src="https://assets.mixkit.co/videos/preview/mixkit-digital-code-background-31128-large.mp4" type="video/mp4" />
                </video>

              </div>
              
            </div>

            {/* Video Controls footer bar */}
            <div className="bg-[#18181F] p-3 border-t border-gray-800 flex items-center justify-between text-xs font-mono">
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center space-x-1.5 text-gray-300 hover:text-white transition-colors cursor-pointer"
              >
                {isPlaying ? <Pause className="w-4 h-4 text-[#FF007F]" /> : <Play className="w-4 h-4 text-[#00F0FF]" />}
                <span>{isPlaying ? "PAUSAR DEMONSTRAÇÃO" : "INICIAR VIDEO"}</span>
              </button>

              <div className="flex items-center space-x-2 text-[10px] text-gray-400">
                <Users className="w-3.5 h-3.5 text-[#00F0FF]" />
                <span>{viewerCount.toLocaleString()} CREATORS ONLINE</span>
              </div>
            </div>

          </div>
        </div>

        {/* Dynamic CTA Botão Principal (Rosa Magenta #FF007F) with Pulsating glow effect */}
        <div id="main-cta-wrapper" className="text-center max-w-md mx-auto space-y-2 mt-4">
          <a
            href="#checkout"
            className="w-full inline-block px-8 py-5 bg-[#FF007F] text-white font-mono font-bold tracking-wider rounded-lg text-sm sm:text-base transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] text-center animate-neon shadow-[0_0_20px_rgba(255,0,127,0.4)] hover:bg-[#FF007F]/95"
          >
            QUERO ME TORNAR UM CREATOR
          </a>
          <span className="block text-[10px] sm:text-xs font-mono text-gray-400 tracking-wider">
            Acesso vitalício por apenas R$ 197 • Liberação imediata
          </span>
        </div>

        {/* 3. DOBRA 2 (O Grande Obstáculo & A Chave) */}
        <section id="obstaculo-section" className="py-12 my-12 border-t border-b border-[#1F1F24] relative">
          
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#00F0FF]/25"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#00F0FF]/25"></div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Big Alert Tag */}
            <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left space-y-4">
              <div className="w-14 h-14 bg-red-600/10 border border-red-500/40 text-red-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(239,68,68,0.1)]">
                <Smartphone className="w-8 h-8 animate-bounce" />
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-[#FF007F] uppercase block font-bold">REQUISITO QUEBRADO</span>
                <h3 className="text-2xl font-display font-extrabold text-white mt-1">Exigência dos 2K</h3>
              </div>
            </div>

            {/* Texts */}
            <div className="md:col-span-8 space-y-4 text-center md:text-left">
              <h3 className="text-xl sm:text-2xl font-bold font-display text-[#00F0FF]">
                O Requisito dos 2.000 Seguidores Bloqueou Você? Não Mais.
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                O TikTok Shop exige 2k seguidores para liberar os recursos de Creator. Nós vamos quebrar essa barreira nos primeiros dias com nossa estratégia de tráfego e conteúdo acelerado por IA. Depois, você vai ligar a máquina de vendas.
              </p>
              
              {/* Highlight bullet */}
              <div className="p-3.5 bg-[#131316] rounded-lg border border-gray-800 flex items-start space-x-3 text-left">
                <CheckCircle className="w-5 h-5 text-[#39FF14] shrink-0 mt-0.5" />
                <p className="text-xs text-gray-300 font-mono">
                  <strong className="text-white">PROCESSO ULTRA-RÁPIDO:</strong> Ative seu perfil comercial de Creator sem precisar de dancinhas vergonhosas ou postar vídeos por meses sem destino. Nosso funil automatizado de aceleração faz isso acontecer em poucos dias de forma legal e segura.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* LIVE DEMO SIMULATION DECK TO MAXIMIZE CONVERSION FEEL */}
        <section id="interactive-live-preview" className="py-8 my-8 max-w-4xl mx-auto bg-[#131316] border border-[#00F0FF]/30 rounded-xl p-5 md:p-8 space-y-6">
          <div className="text-center space-y-2">
            <span className="text-[10px] font-mono text-[#00F0FF] uppercase tracking-wider block font-bold">[ SIMULADOR DE LIVES DE ALTA PERFORMANCE ]</span>
            <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white">Veja a IA Trabalhando Ao Vivo</h3>
            <p className="text-xs text-gray-400 max-w-md mx-auto">
              Simule o comportamento do software para o seu produto. Mude o nicho abaixo e observe como a inteligência e os widgets se moldam instantaneamente para chamar a atenção.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            
            {/* Setting controller */}
            <div className="md:col-span-5 space-y-4 flex flex-col justify-between">
              
              {/* Select niche */}
              <div className="space-y-2">
                <span className="text-[11px] font-mono text-gray-400 uppercase tracking-widest block font-semibold">1. Escolha o Segmento de Produto:</span>
                <div className="grid grid-cols-2 gap-2">
                  {(["Moda", "Suplementos", "E-commerce", "Infoprodutores"] as const).map((niche) => (
                    <button
                      key={niche}
                      onClick={() => setDemoNiche(niche)}
                      className={`px-3 py-2 text-xs font-mono font-bold rounded border text-left flex justify-between items-center transition-all cursor-pointer ${
                        demoNiche === niche 
                          ? "bg-[#00F0FF]/15 text-[#00F0FF] border-[#00F0FF]"
                          : "bg-[#0B0B0C] border-gray-800 text-gray-400 hover:text-white"
                      }`}
                    >
                      <span>{niche}</span>
                      <span className={`w-1.5 h-1.5 rounded-full ${demoNiche === niche ? "bg-[#00F0FF]" : "bg-transparent"}`}></span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Action logs */}
              <div className="space-y-2 bg-[#0B0B0C] rounded p-3 border border-gray-800">
                <span className="text-[10px] font-mono text-gray-500 uppercase block tracking-wider font-semibold">Gatilho de Conversão Excitado:</span>
                <p className="text-xs font-mono text-gray-200">
                  {customClonePrompt}
                </p>
              </div>

              {/* Interactive trigger links */}
              <div className="space-y-2">
                <span className="text-[11px] font-mono text-gray-400 uppercase tracking-widest block font-semibold">2. Forçar Gatilho Manual:</span>
                <div className="grid grid-cols-3 gap-1.5">
                  <button 
                    onClick={() => triggerManualAction("pix")}
                    className="bg-[#39FF14]/15 border border-[#39FF14]/50 hover:bg-[#39FF14]/30 text-[#39FF14] text-[9px] font-mono font-bold py-2 rounded uppercase tracking-tighter"
                  >
                    Simular Pix
                  </button>
                  <button 
                    onClick={() => triggerManualAction("gift")}
                    className="bg-[#00F0FF]/15 border border-[#00F0FF]/50 hover:bg-[#00F0FF]/30 text-[#00F0FF] text-[9px] font-mono font-bold py-2 rounded uppercase tracking-tighter"
                  >
                    Simular Presente
                  </button>
                  <button 
                    onClick={() => triggerManualAction("clone")}
                    className="bg-purple-500/15 border border-purple-500/50 hover:bg-purple-500/30 text-purple-300 text-[9px] font-mono font-bold py-2 rounded uppercase tracking-tighter"
                  >
                    Disparar Clone
                  </button>
                </div>
              </div>

            </div>

            {/* Smart mobile stream box mockup */}
            <div className="md:col-span-7 bg-[#0B0B0C] rounded-lg border border-gray-800 overflow-hidden relative flex flex-col justify-between min-h-[300px]">
              
              {/* Scanner effect line moving */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-[#00F0FF]/40 animate-scanline pointer-events-none z-10"></div>

              {/* Streaming HUD Header */}
              <div className="p-3 bg-gradient-to-b from-black/80 to-transparent flex items-center justify-between z-10 relative">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded-full bg-[#FF007F] flex items-center justify-center font-bold text-xs">A</div>
                  <div>
                    <div className="text-[10px] font-bold text-white uppercase leading-none">Canal de Vendas IA_PRO</div>
                    <div className="text-[8px] font-mono text-[#39FF14] tracking-widest flex items-center">
                      <span className="w-1 h-1 rounded-full bg-[#39FF14] mr-1"></span> LIVE TRANSMITINDO
                    </div>
                  </div>
                </div>

                <div className="bg-[#FF007F]/20 px-2 py-0.5 rounded border border-[#FF007F]/40 text-[9px] text-[#FF007F] font-mono font-bold">
                  SISTEMA_ATIVO
                </div>
              </div>

              {/* Center alert overlay render simulation */}
              <div className="p-4 flex flex-col items-center justify-center my-auto z-10 relative min-h-[140px]">
                {liveAlerts.length > 0 ? (
                  <div className="bg-black/90 border-2 border-[#00F0FF] rounded-lg p-3 shadow-[0_0_15px_rgba(0,240,255,0.4)] max-w-xs text-center space-y-1.5 animate-bounce">
                    <span className="text-[9px] font-mono text-[#00F0FF] uppercase tracking-wider block font-bold">WIDGET GAMIFICAÇÃO</span>
                    <h4 className="text-xs font-extrabold text-white">{liveAlerts[0].text}</h4>
                    <p className="text-[9px] font-mono text-gray-400">{liveAlerts[0].sub}</p>
                  </div>
                ) : (
                  <div className="text-gray-500 font-mono text-[10px] text-center">Nenhum gatilho disparado recentemente...</div>
                )}
              </div>

              {/* Overlay Bottom Status */}
              <div className="p-3 bg-gradient-to-t from-black/90 to-transparent z-10 relative">
                <div className="flex justify-between items-end text-[9px] font-mono text-gray-400">
                  <div className="space-y-1">
                    <div className="text-white text-[10px]">PRODUTO ATIVO:</div>
                    <div className="text-[#39FF14] font-bold uppercase py-0.5 px-2 bg-emerald-950/40 rounded border border-emerald-500/30">
                      Nicho: {demoNiche} (Otimizado)
                    </div>
                  </div>
                  <div className="text-right">
                    <span>SEGUIDORES: RUMO AOS <span className="text-white">10K</span></span>
                  </div>
                </div>
              </div>

              {/* Background abstract graphic matrix pattern */}
              <div className="absolute inset-0 bg-[#070709] bg-[radial-gradient(#222_1px,transparent_1px)] [background-size:12px_12px] opacity-40"></div>

            </div>

          </div>
        </section>

        {/* 4. DOBRA 3 (O Que Você Vai Dominar - Módulos em Cards Mobile) */}
        <section id="modulos-section" className="py-12 my-12">
          
          <div className="text-center space-y-2 mb-10">
            <span className="text-xs font-mono tracking-widest text-[#00F0FF] uppercase block font-bold">O CURRICULO COMPLETO</span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
              O Que Você que Vai Dominar com a Nossa Licença
            </h2>
            <p className="text-sm text-gray-400 max-w-xl mx-auto">
              Nossa estrutura foi planejada visando um único objetivo: colocar dinheiro rápido no seu bolso de forma prática, dominando as regras do TikTok Shop.
            </p>
          </div>

          {/* Cards vertical stack responsive */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* CARD 1 */}
            <div className="bg-[#131316] border border-gray-800 rounded-xl p-5 hover:border-[#00F0FF]/60 transition-all flex flex-col justify-between space-y-4">
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded bg-[#00F0FF]/15 flex items-center justify-center text-[#00F0FF] border border-[#00F0FF]/30 font-bold font-mono">
                  01
                </div>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-500/20 uppercase font-bold">DESTREVE RÁPIDO</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-display">MÓDULO 01 - Rompendo a Barreira dos 2K</h3>
                <p className="text-xs sm:text-sm text-gray-400 mt-2 leading-relaxed">
                  Como destravar a conta de Creator rápido e de forma orgânica ou paga. Esqueça o limite imposto pela plataforma e libere o carrinho de compras imediatamente para lucrar no primeiro dia.
                </p>
              </div>
              <div className="border-t border-gray-800/60 pt-3 flex items-center space-x-2 text-[10px] font-mono text-gray-400">
                <Users className="w-3.5 h-3.5" />
                <span>Nenhum seguidor preliminar obrigatório</span>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="bg-[#131316] border border-gray-800 rounded-xl p-5 hover:border-[#FF007F]/60 transition-all flex flex-col justify-between space-y-4">
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded bg-[#FF007F]/15 flex items-center justify-center text-[#FF007F] border border-[#FF007F]/30 font-bold font-mono">
                  02
                </div>
                <span className="text-[10px] font-mono text-purple-400 bg-purple-950/50 px-2 py-0.5 rounded border border-purple-500/20 uppercase font-bold">VOZ BIOMÉTRICA</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-display">MÓDULO 02 - Fábrica de Clones com IA</h3>
                <p className="text-xs sm:text-sm text-gray-400 mt-2 leading-relaxed">
                  Como usar o Flow para clonar sua imagem e voz para criar propagandas e anúncios sem precisar gravar do zero. Crie conteúdos ilimitados com textos digitados que rodam de forma fluida.
                </p>
              </div>
              <div className="border-t border-gray-800/60 pt-3 flex items-center space-x-2 text-[10px] font-mono text-[#00F0FF]">
                <Cpu className="w-3.5 h-3.5" />
                <span>Geração de voz em menos de 10 segundos</span>
              </div>
            </div>

            {/* CARD 3 */}
            <div className="bg-[#131316] border border-gray-800 rounded-xl p-5 hover:border-[#00F0FF]/60 transition-all flex flex-col justify-between space-y-4">
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded bg-[#00F0FF]/15 flex items-center justify-center text-[#00F0FF] border border-[#00F0FF]/30 font-bold font-mono">
                  03
                </div>
                <span className="text-[10px] font-mono text-[#00F0FF] bg-[#00F0FF]/5 px-2 py-0.5 rounded border border-[#00F0FF]/25 uppercase font-bold">ESTÉTICA PRO</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-display">MÓDULO 03 - Cenografia de Elite para Lives</h3>
                <p className="text-xs sm:text-sm text-gray-400 mt-2 leading-relaxed">
                  Configuração de overlays, efeitos de transição de cena, transformação e textos dinâmicos na tela. Destaque sua transmissão com uma roupagem profissional cyberpunk premium que assusta a concorrência.
                </p>
              </div>
              <div className="border-t border-gray-800/60 pt-3 flex items-center space-x-2 text-[10px] font-mono text-gray-400">
                <Layers className="w-3.5 h-3.5" />
                <span>Estilo HUD moderno otimizado para celular</span>
              </div>
            </div>

            {/* CARD 4 */}
            <div className="bg-[#131316] border border-gray-800 rounded-xl p-5 hover:border-[#FF007F]/60 transition-all flex flex-col justify-between space-y-4">
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded bg-[#FF007F]/15 flex items-center justify-center text-[#FF007F] border border-[#FF007F]/30 font-bold font-mono">
                  04
                </div>
                <span className="text-[10px] font-mono text-[#FF007F] bg-[#FF007F]/5 px-2 py-0.5 rounded border border-[#FF007F]/25 uppercase font-bold">ENGAGEMENT EXTRA</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-display">MÓDULO 04 - Gamificação e Gatilhos de Venda</h3>
                <p className="text-xs sm:text-sm text-gray-400 mt-2 leading-relaxed">
                  Como programar notificações animadas automáticas que piscam na tela quando alguém compra, segue, compartilha ou envia presentes específicos. Estimule seus seguidores a enviar moedas instantâneas.
                </p>
              </div>
              <div className="border-t border-gray-800/60 pt-3 flex items-center space-x-2 text-[10px] font-mono text-[#39FF14]">
                <Zap className="w-3.5 h-3.5" />
                <span>Interatividade automatizada nativa</span>
              </div>
            </div>

          </div>
        </section>

        {/* 5. DOBRA 4 (O Acelerador - Seção do Order Bump integrada e funcional) */}
        <section id="order-bump-section" className="py-8 my-12 bg-gradient-to-r from-gray-900 to-[#131316] rounded-xl border border-dashed border-[#00F0FF] p-6 max-w-2xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 text-[8px] font-mono text-gray-500">ACELERADOR_SPEED</div>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
            <div className="space-y-2">
              <div className="inline-flex items-center space-x-1.5 bg-[#FF007F]/10 border border-[#FF007F]/30 px-2 py-0.5 rounded text-[9px] text-[#FF007F] font-mono font-bold uppercase tracking-wider">
                Oferta Exclusiva de Checkout
              </div>
              <h3 className="text-[15px] sm:text-[17px] font-bold text-white leading-snug">
                Adicione o Kit de Transição de Hardware
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed max-w-md">
                Acelere Seus Resultados no Checkout por apenas <strong className="text-white">R$ 47,00</strong>: Adicione o Pacote de Efeitos Prontos + Guia de Configuração de Hardware e Iluminação + 500 Prompts de IA para Anúncios de Alta Conversão.
              </p>
            </div>

            {/* Simulated functional order bump toggle switch */}
            <button
              onClick={() => setOrderBumpSelected(!orderBumpSelected)}
              className={`w-full sm:w-auto px-4 py-3.5 rounded-lg border font-mono text-xs font-bold shrink-0 transition-all flex items-center justify-between sm:justify-start space-x-3 cursor-pointer ${
                orderBumpSelected 
                  ? "bg-[#39FF14]/15 border-[#39FF14] text-[#39FF14] shadow-[0_0_12px_rgba(57,255,20,0.2)]"
                  : "bg-[#0B0B0C] border-gray-800 text-gray-400 hover:text-white"
              }`}
            >
              <div className="flex items-center space-x-2">
                <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${orderBumpSelected ? "border-[#39FF14]" : "border-gray-600"}`}>
                  {orderBumpSelected && <Check className="w-3.5 h-3.5 text-[#39FF14]" />}
                </span>
                <span>{orderBumpSelected ? "ADICIONADO!" : "ADICIONAR POR R$ 47"}</span>
              </div>
            </button>
          </div>
        </section>

        {/* PROOF DEPOIMENTOS FEEDBACK COMPONENT TO STRENGTHEN SELLING CRITERION */}
        <section id="depoimentos" className="py-8 my-8 border-t border-gray-900">
          <div className="text-center space-y-2 mb-10">
            <span className="text-[10px] font-mono text-[#39FF14] uppercase tracking-wider block font-bold">[ PROVA SOCIAL REAL ]</span>
            <h3 className="text-2xl font-display font-extrabold text-white">Casos de Sucesso de Alunos</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                id: "FB-01",
                user: "Rodrigo Vasconcelos",
                views: "3k seguidores conquistados",
                result: "+R$ 14.890 em 7 dias",
                content: "Eu não tinha os 2 mil seguidores obrigatórios e achei que ia atrasar. Com o Shop Creator fiz o processo de aceleração e em 3 dias estava vendendo com a minha voz clonada por IA de forma 100% automática!",
                avatarColor: "from-pink-500 to-rose-500",
              },
              {
                id: "FB-02",
                user: "Sarah Carolina Alencar",
                views: "Loja de Cosméticos",
                result: "Esgotou estoque em 40min",
                content: "Espetacular! Toda vez que eu recebo um Pix o painel pisca em rosa choque direto na transmissão do OBS. As compradoras amam a gamificação da live e disputam cada bônus!",
                avatarColor: "from-cyan-400 to-teal-500",
              },
              {
                id: "FB-03",
                user: "Gustavo Mendes",
                views: "Dropshipper Independente",
                result: "R$ 8.922 faturados na Live",
                content: "A aceleração de hardware do Shop Creator é real. Rodei a live com overlays cyberpunk em um computador médio sem nenhuma lentidão ou queda de frame rate. Vale cada centavo!",
                avatarColor: "from-purple-500 to-indigo-600",
              }
            ].map((feedback) => (
              <div key={feedback.id} className="bg-[#131316] border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition">
                <div className="flex items-center space-x-3 mb-3">
                  <div className={`w-9 h-9 rounded-full bg-gradient-to-tr ${feedback.avatarColor} flex items-center justify-center font-bold text-xs uppercase text-white`}>
                    {feedback.user.substring(0, 2)}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{feedback.user}</h4>
                    <span className="text-[9px] font-mono text-[#00F0FF]">{feedback.views}</span>
                  </div>
                </div>
                <div className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/20 w-fit mb-2">
                  {feedback.result}
                </div>
                <p className="text-xs text-gray-400 leading-relaxed italic">
                  "{feedback.content}"
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION: CONHEÇA O MENTOR */}
        <section id="backstage-mentor" className="py-12 my-12 border-t border-gray-900 relative">
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#FF007F]/25"></div>
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#FF007F]/25"></div>

          <div className="text-center space-y-2 mb-10">
            <span className="text-[10px] font-mono text-[#00F0FF] uppercase tracking-wider block font-bold">[ ENGENHARIA E CONHECIMENTO ]</span>
            <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white">Conheça o Mentor</h3>
            <p className="text-sm text-gray-400 max-w-xl mx-auto">
              Aprenda com quem tem bagagem sólida em tecnologia e desenvolveu a automação perfeita para o TikTok Shop.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center max-w-4xl mx-auto bg-[#131316] rounded-2xl p-6 sm:p-8 border border-gray-800 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
            
            {/* Left Col: Headshot Image with cyberpunk scanner effect */}
            <div className="md:col-span-5 flex justify-center w-full">
              <div className="relative group w-full max-w-[280px] aspect-square rounded-xl overflow-hidden border-2 border-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                {/* Scanner pulse effect on image hover */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-[#00F0FF] animate-scanline pointer-events-none z-10"></div>
                
                {/* Responsive Image */}
                <img 
                  src="https://i.imgur.com/4VTx1ZM.png" 
                  alt="Lúcio Pascoal" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-all duration-500 transform group-hover:scale-105"
                  onError={(e) => {
                    // Fallback to a high quality professional profile image if Imgur blocks hotlinking
                    e.currentTarget.src = "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600";
                  }}
                />
                
                {/* Absolute overlay elements */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/40 to-transparent p-4 text-center">
                  <span className="text-[10px] font-mono tracking-widest text-[#00F0FF] font-bold">[ LÚCIO PASCOAL ]</span>
                </div>
              </div>
            </div>

            {/* Right Col: Resume details and copy */}
            <div className="md:col-span-7 space-y-5 text-left">
              <div className="space-y-2">
                <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded bg-[#39FF14]/10 border border-[#39FF14]/30 text-[#39FF14] text-xs font-mono font-bold uppercase">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>SISTEMAS & INTELIGÊNCIA ARTIFICIAL</span>
                </div>
                <h4 className="text-2xl font-display font-extrabold text-white font-sans">Lúcio Pascoal</h4>
                <p className="text-xs font-mono text-gray-400">
                  Especialista em IA & TikTok Shop Creator
                </p>
              </div>

              <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-sans">
                <strong className="text-white">Lúcio Pascoal</strong> - analista de sistemas a mais de 20 anos, especialista em inteligência artificial e <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF007F] to-[#00F0FF] font-extrabold font-mono">TIKTOKSHOP CREATOR!</span>
              </p>

              <div className="border-t border-gray-800/80 pt-4 space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 rounded-full bg-[#00F0FF]/15 border border-[#00F0FF]/40 flex items-center justify-center text-[#00F0FF] shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </div>
                  <p className="text-xs text-gray-400 font-sans">
                    <strong className="text-white font-mono uppercase">20+ Anos de Carreira:</strong> Sólida experiência como analista de sistemas e desenvolvimento de soluções empresariais escaláveis e automatizadas.
                  </p>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 rounded-full bg-[#FF007F]/15 border border-[#FF007F]/40 flex items-center justify-center text-[#FF007F] shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </div>
                  <p className="text-xs text-gray-400 font-sans">
                    <strong className="text-white font-mono uppercase">Especialista em IA:</strong> Criação de agentes inteligentes e clones de voz biométricos desenhados para vender no piloto automático.
                  </p>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 rounded-full bg-[#39FF14]/15 border border-[#39FF14]/40 flex items-center justify-center text-[#39FF14] shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </div>
                  <p className="text-xs text-gray-400 font-sans">
                    <strong className="text-white font-mono uppercase">Creator Validado:</strong> Estruturas validadas dentro das mecânicas avançadas e algoritmos do próprio TikTok Shop.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 6. DOBRA 5 (Oferta Final Irresistível) */}
        <section id="checkout" className="py-12 my-12 bg-[#131316] border-2 border-[#FF007F] rounded-2xl p-6 sm:p-10 text-center relative overflow-hidden max-w-2xl mx-auto shadow-[0_0_30px_rgba(255,0,127,0.15)]">
          
          <div className="absolute top-0 left-0 bg-[#FF007F] text-black text-[9px] font-extrabold font-mono uppercase px-3 py-1.5 tracking-wider rounded-br-lg">
            OFERTA ÚNICA LIMITADA
          </div>
          
          <div className="space-y-6 pt-4">
            <h3 className="text-xl sm:text-2xl font-display font-black text-white">
              Tudo o que você precisa para dominar o TikTok Shop por um valor ridículo.
            </h3>
            
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-md mx-auto">
              Ganhe acesso total à infraestrutura de clonagem biométrica de voz por IA, as ferramentas de notificação na tela por GPU e nossa estratégia expressa de destravar os 2K seguidores legítimos.
            </p>

            {/* Price section block */}
            <div className="bg-[#0B0B0C] rounded-xl p-4 border border-gray-800 max-w-sm mx-auto space-y-1">
              <span className="text-xs text-gray-500 line-through font-mono">De R$ 497,00</span>
              <div className="flex items-center justify-center space-x-1">
                <span className="text-xs font-mono text-[#39FF14] uppercase font-bold mr-1">R$</span>
                <span className="text-4xl sm:text-5xl font-display font-black text-white tracking-tight">
                  {totalPrice.toFixed(2).replace(".", ",")}
                </span>
              </div>
              <span className="block text-[10px] text-[#39FF14] font-mono font-bold tracking-wider">
                OU 12X NO CARTÃO COM PARCELAS SEGURAS
              </span>
              {orderBumpSelected && (
                <span className="block text-[9px] text-[#00F0FF] font-mono">
                  *Incluído adicional de Checkout (R$ 47,00)
                </span>
              )}
            </div>

            {/* Final CTA Button */}
            <div className="max-w-sm mx-auto">
              <button
                onClick={() => setShowCheckout(true)}
                className="w-full px-6 py-5 bg-[#FF007F] hover:bg-[#FF007F]/95 text-white font-mono font-bold tracking-wider rounded-lg text-sm sm:text-base uppercase transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.98] shadow-[0_0_20px_rgba(255,0,127,0.4)] cursor-pointer"
              >
                QUERO ME TORNAR UM CREATOR AGORA
              </button>
            </div>

            {/* Guarantee proof visual */}
            <div className="pt-6 border-t border-gray-800/80 max-w-md mx-auto flex flex-col sm:flex-row items-center sm:items-start gap-4 text-left">
              <div className="w-12 h-12 bg-[#00F0FF]/15 rounded-full flex items-center justify-center text-[#00F0FF] shrink-0 border border-[#00F0FF]/30">
                <Award className="w-7 h-7" />
              </div>
              <div className="space-y-1 text-center sm:text-left">
                <p className="text-xs font-bold text-white">Garantia Incondicional de 7 Dias</p>
                <p className="text-[11px] text-gray-400 leading-snug">
                  Seu sucesso ou seu dinheiro de volta. Experimente e se a IA ou os widgets de lives não alavancarem seu alcance em até 7 dias, solicite reembolso integral imediato.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* INTERACTIVE FAQ TOGGLES COLLAPSIBLE */}
        <section id="faq" className="py-12 max-w-2xl mx-auto">
          <div className="text-center space-y-2 mb-8">
            <span className="text-[10px] font-mono text-[#00F0FF] uppercase tracking-wider block font-bold">DÚVIDAS FREQUENTES</span>
            <h3 className="text-2xl font-display font-extrabold text-white">Faq de Suporte Imediato</h3>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <div 
                  key={faq.id} 
                  className="bg-[#131316] border border-gray-800 rounded-lg overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                    className="w-full p-4 text-left flex items-center justify-between text-xs sm:text-sm font-semibold hover:bg-gray-900/50 transition-colors focus:outline-none cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-[#00F0FF]" /> : <ChevronDown className="w-4 h-4 text-[#FF007F]" />}
                  </button>

                  <div 
                    className={`transition-all duration-300 ease-in-out ${
                      isOpen ? "max-h-[200px] border-t border-gray-800/80 p-4" : "max-h-0 pointer-events-none opacity-0"
                    }`}
                  >
                    <p className="text-xs text-gray-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#1F1F24] bg-[#070709] py-12 px-4 sm:px-8 text-center text-xs font-mono text-gray-500 relative z-10">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-6 h-6 rounded bg-gray-800 flex items-center justify-center font-bold text-[10px] text-[#00F0FF]">S2</div>
            <span className="text-white text-xs font-sans font-bold">Shop Creator 2K PRO - Otimização Extrema</span>
          </div>
          
          <p className="max-w-xl mx-auto text-[10px] text-gray-500">
            Todos os direitos reservados. CNPJ 41.258.981/0001-20. As marcas exibidas nesta página possuem direitos autorais de seus respectivos proprietários. Este site é um acelerador de performance de marketing e não possui vínculos diretos de fusão ou propriedade com a marca TikTok.
          </p>

          <div className="flex items-center justify-center space-x-6 text-[10px] text-gray-400 pt-2">
            <a href="#" className="hover:text-white transition">Políticas de Privacidade</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition">Termos de Uso</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition">Suporte Técnico</a>
          </div>
        </div>
      </footer>

      {/* ⚠️ CHEKOUT MODAL SIMULATOR FOR REALISTIC HIGH CONVERSION CRO EXPERIENCE */}
      {showCheckout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-black/80">
          <div className="bg-[#131316] w-full max-w-md rounded-2xl border-2 border-[#FF007F] overflow-hidden shadow-[0_0_40px_rgba(255,0,127,0.3)] animate-cyan">
            
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#FF007F] to-[#7C3AED] px-5 py-4 flex items-center justify-between text-white">
              <div className="flex items-center space-x-2">
                <Lock className="w-4 h-4 text-white animate-pulse" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider">CHECKOUT_SEGURO_2K</span>
              </div>
              <button 
                onClick={() => {
                  setShowCheckout(false);
                  setCheckoutStep("billing");
                }}
                className="text-white hover:text-gray-200 transition p-1 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Progress indicators */}
            <div className="px-5 py-3.5 bg-[#0B0B0C] border-b border-gray-800 flex justify-between items-center text-[10px] font-mono">
              <div className="flex items-center space-x-1.5">
                <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold ${
                  checkoutStep === "billing" ? "bg-[#00F0FF] text-black" : "bg-[#39FF14] text-black"
                }`}>1</div>
                <span className={checkoutStep === "billing" ? "text-white" : "text-gray-400"}>DADOS DE CONTATO</span>
              </div>
              <div className="h-px bg-gray-800 flex-1 mx-3"></div>
              <div className="flex items-center space-x-1.5">
                <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold ${
                  checkoutStep === "payment" ? "bg-[#00F0FF] text-black" : "bg-gray-800 text-gray-500"
                }`}>2</div>
                <span className={checkoutStep === "payment" ? "text-white" : "text-gray-400"}>REDIRECIONAMENTO</span>
              </div>
            </div>

            {/* STEP 1: BILLING DETAILS */}
            {checkoutStep === "billing" ? (
              <div className="p-5 space-y-4">
                <div className="text-center space-y-1">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Garanta sua Licença via WhatsApp</h4>
                  <p className="text-[10px] text-gray-400">Preencha seus contatos para gerar o cupom e iniciar o atendimento.</p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-gray-400 font-bold block uppercase tracking-wide">Nome Completo:</label>
                    <input 
                      type="text" 
                      placeholder="Ex: Carlos Mendes"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-[#0B0B0C] text-sm text-white rounded border border-gray-800 px-3 py-2.5 focus:border-[#00F0FF] focus:outline-none focus:ring-1 focus:ring-[#00F0FF]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-gray-400 font-bold block uppercase tracking-wide">E-mail para Cadastro:</label>
                    <input 
                      type="email" 
                      placeholder="Ex: seu-nome@email.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full bg-[#0B0B0C] text-sm text-white rounded border border-gray-800 px-3 py-2.5 focus:border-[#00F0FF] focus:outline-none focus:ring-1 focus:ring-[#00F0FF]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-gray-400 font-bold block uppercase tracking-wide">Número de WhatsApp:</label>
                    <input 
                      type="tel" 
                      placeholder="Ex: (81) 98894-9790"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-[#0B0B0C] text-sm text-white rounded border border-gray-800 px-3 py-2.5 focus:border-[#00F0FF] focus:outline-none focus:ring-1 focus:ring-[#00F0FF]"
                    />
                  </div>
                </div>

                {/* Validation and click details */}
                <button
                  type="button"
                  onClick={() => {
                    if (customerName && customerEmail && customerPhone) {
                      const message = `Olá! Gostaria de garantir minha licença do Shop Creator 2K.\n\nMeus dados:\n- Nome: ${customerName}\n- E-mail: ${customerEmail}\n- WhatsApp: ${customerPhone}\n- Adicional de Checkout: ${orderBumpSelected ? "Sim (Adicionar R$ 47,00)" : "Não"}\n- Valor Total: R$ ${totalPrice.toFixed(2).replace(".", ",")}`;
                      const whatsappUrl = `https://wa.me/5581988949790?text=${encodeURIComponent(message)}`;
                      window.open(whatsappUrl, "_blank");
                      setCheckoutStep("payment");
                    } else {
                      alert("Por favor, preencha todos os campos para iniciar seu atendimento personalizados!");
                    }
                  }}
                  className="w-full mt-4 bg-[#FF007F] hover:bg-[#FF007F]/90 text-white font-mono font-bold py-3.5 rounded text-xs uppercase cursor-pointer flex items-center justify-center space-x-1"
                >
                  <span>ABRIR WHATSAPP & GARANTIR DESCONTO</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </button>

                <div className="text-center pt-2">
                  <a 
                    href={`https://wa.me/5581988949790?text=${encodeURIComponent("Olá! Gostaria de garantir a minha licença do Shop Creator 2K.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-mono text-[#00F0FF] hover:underline block"
                  >
                    🚀 Ir direto para o WhatsApp sem preencher dados
                  </a>
                </div>
              </div>
            ) : (
              /* STEP 2: WHATSAPP DIRECT ACTION AND FALLBACK LINK */
              <div className="p-5 space-y-4">
                <div className="bg-[#0B0B0C] border border-[#39FF14]/30 rounded-lg p-4 space-y-2 text-center">
                  <div className="flex items-center justify-center space-x-1.5 text-[#39FF14] text-xs font-mono font-bold uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#39FF14] animate-ping"></span>
                    <span>Redirecionando para o WhatsApp...</span>
                  </div>
                  <p className="text-xs text-gray-300">Tempo limite para garantir o bônus: <strong className="text-white">{formatTime(countdownMinutes * 60 + countdownSeconds)}</strong></p>
                </div>

                <div className="space-y-4 text-center">
                  <p className="text-xs text-gray-400">
                    Sua conversa do WhatsApp deve ter sido aberta em uma nova guia. Se o seu navegador bloqueou a abertura automática, clique no botão brilhante abaixo para iniciar a conversa:
                  </p>

                  <div className="py-2">
                    <a 
                      href={`https://wa.me/5581988949790?text=${encodeURIComponent(
                        `Olá! Gostaria de garantir minha licença do Shop Creator 2K.\n\nMeus dados:\n- Nome: ${customerName}\n- E-mail: ${customerEmail}\n- WhatsApp: ${customerPhone}\n- Adicional de Checkout: ${orderBumpSelected ? "Sim (Adicionar R$ 47,00)" : "Não"}\n- Valor Total: R$ ${totalPrice.toFixed(2).replace(".", ",")}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center bg-[#39FF14] hover:bg-[#39FF14]/90 text-black font-mono font-bold py-3.5 px-4 rounded text-xs uppercase cursor-pointer"
                    >
                      💬 CLIQUE AQUI PARA FALAR CONOSCO
                    </a>
                  </div>
                </div>

                {/* Checkout pricing sum */}
                <div className="border-t border-gray-800 pt-3 text-xs flex justify-between items-center font-mono text-gray-300">
                  <div className="space-y-0.5">
                    <span>VALOR TOTAL INVESTIMENTO:</span>
                    <span className="block text-[8px] text-gray-500">Chave de desconto: Ativa</span>
                  </div>
                  <span className="text-base font-extrabold text-[#39FF14]">R$ {totalPrice.toFixed(2).replace(".", ",")}</span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setCheckoutStep("billing")}
                    className="flex-1 bg-gray-900 hover:bg-gray-800 text-gray-300 font-mono text-[10px] uppercase font-bold py-2.5 rounded cursor-pointer"
                  >
                    Voltar e alterar dados
                  </button>
                  <button
                    onClick={() => {
                      setShowCheckout(false);
                      setCheckoutStep("billing");
                    }}
                    className="flex-1 bg-[#FF007F]/20 hover:bg-[#FF007F]/30 border border-[#FF007F]/60 text-[#FF007F] font-mono text-[10px] uppercase font-bold py-2.5 rounded cursor-pointer"
                  >
                    Confirmar Envio
                  </button>
                </div>
              </div>
            )}

            {/* Guarantee and safety badges in footer of checkout modal */}
            <div className="bg-[#0B0B0C] p-4 text-[9px] font-mono text-gray-500 text-center flex items-center justify-center space-x-4 border-t border-gray-800">
              <span className="flex items-center"><Shield className="w-3 h-3 text-[#00F0FF] mr-1" /> GATEWAY CRIPTOGRAFADO</span>
              <span>•</span>
              <span className="flex items-center"><Check className="w-3 h-3 text-[#39FF14] mr-1" /> TESTADO SEGURO</span>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
