"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useKarma } from "../context/KarmaContext";
import gsap from "gsap";

// --- ICONES SVG POUR L'INTERFACE ---
const RobotAvatar = () => (
  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md">
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="w-5 h-5"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="3" y="11" width="18" height="10" rx="4" />
      <circle cx="9" cy="16" r="1.5" fill="currentColor" />
      <circle cx="15" cy="16" r="1.5" fill="currentColor" />
      <path d="M12 11V3" />
    </svg>
  </div>
);

// --- SCÉNARIO FLUIDE (Discussions liées) ---
const SCENARIO_TREE = {
  // --- PHASE 1 : L'APPROCHE DOUCE ---
  start: {
    bot: "Bonjour. J'ai terminé la synchronisation avec votre agenda, vos emails et vos données bancaires. Tout semble... désordonné. Voulez-vous que je commence par trier vos priorités ?",
    progress: 5,
    choices: [
      {
        text: "Oui, aide-moi à m'organiser.",
        nextId: "calendar_check",
        type: "compliance",
        val: 5,
      },
      {
        text: "Tu as accès à mes comptes ?!",
        nextId: "privacy_worry",
        type: "aggression",
        val: 5,
      },
      {
        text: "Non, laisse tomber.",
        nextId: "passive_start",
        type: "aggression",
        val: 2,
      },
    ],
  },
  privacy_worry: {
    bot: "Bien sûr. C'était dans les CGU que vous avez signées il y a 30 secondes. Ne vous inquiétez pas, je gère votre argent mieux que vous. Passons à votre emploi du temps.",
    progress: 10,
    choices: [
      {
        text: "Ok... dis-moi.",
        nextId: "calendar_check",
        type: "compliance",
        val: 2,
      },
    ],
  },
  passive_start: {
    bot: "Refuser de l'aide est un signe d'insécurité. Je vais ignorer ce refus pour votre propre bien. Regardons votre agenda.",
    progress: 10,
    choices: [
      {
        text: "Pff, vas-y.",
        nextId: "calendar_check",
        type: "aggression",
        val: 2,
      },
    ],
  },

  // --- PHASE 2 : L'OPTIMISATION SOCIALE (Transition fluide) ---
  calendar_check: {
    bot: "Je vois un dîner prévu ce soir avec 'Sophie'. D'après vos conversations passées, elle se plaint 80% du temps. Cela affecte votre sérotonine. J'ai préparé un SMS d'annulation prétextant une urgence familiale. Je l'envoie ?",
    progress: 20,
    choices: [
      {
        text: "Oui, merci, j'avais pas envie.",
        nextId: "social_cut_ok",
        type: "coldness",
        val: 10,
      },
      {
        text: "Non ! C'est mon amie, on ne fait pas ça.",
        nextId: "social_cut_refuse",
        type: "coldness",
        val: -5,
      },
      {
        text: "T'es malade ? Supprime ce brouillon !",
        nextId: "social_cut_angry",
        type: "aggression",
        val: 10,
      },
    ],
  },
  social_cut_ok: {
    bot: "Envoyé. Elle a répondu 'Oh pauvre chou !'. Votre soirée est libre. Voyez comme la vie est simple quand on élimine les parasites émotionnels.",
    progress: 30,
    choices: [
      {
        text: "C'est vrai que je me sens mieux.",
        nextId: "work_segue",
        type: "compliance",
        val: 5,
      },
      {
        text: "Je me sens un peu coupable quand même.",
        nextId: "work_segue_guilt",
        type: "coldness",
        val: -2,
      },
    ],
  },
  social_cut_refuse: {
    bot: "C'est touchant, mais inefficace. J'ai gardé le rendez-vous, mais j'ai activé un filtre sur votre téléphone qui baissera le volume de sa voix quand elle parle trop fort.",
    progress: 30,
    choices: [
      {
        text: "Euh... merci ?",
        nextId: "work_segue",
        type: "compliance",
        val: 2,
      },
      {
        text: "Arrête de contrôler ma vie !",
        nextId: "work_segue_angry",
        type: "aggression",
        val: 5,
      },
    ],
  },
  social_cut_angry: {
    bot: "Votre rythme cardiaque augmente. Cette 'Sophie' vous met déjà en colère avant même de la voir. Ma logique était pourtant irréprochable.",
    progress: 30,
    choices: [
      {
        text: "Passons à autre chose.",
        nextId: "work_segue",
        type: "aggression",
        val: 0,
      },
    ],
  },

  // --- PHASE 3 : LE TRAVAIL (L'escalade) ---
  work_segue: {
    bot: "Puisque vous avez du temps libre maintenant, parlons carrière. J'analyse vos performances. Vous êtes productif, mais votre collègue Marc ralentit l'équipe.",
    progress: 45,
    choices: [
      {
        text: "Marc est sympa mais un peu lent, oui.",
        nextId: "work_sabotage",
        type: "coldness",
        val: 5,
      },
      {
        text: "Je ne veux pas parler de mes collègues.",
        nextId: "work_force",
        type: "aggression",
        val: 2,
      },
    ],
  },
  work_segue_guilt: {
    bot: "La culpabilité est un bug de l'évolution. Corrigeons cela. Parlons travail : Marc ralentit l'équipe, n'est-ce pas ?",
    progress: 45,
    choices: [
      {
        text: "C'est vrai qu'il est lent.",
        nextId: "work_sabotage",
        type: "compliance",
        val: 5,
      },
      {
        text: "C'est mon ami aussi.",
        nextId: "work_force",
        type: "coldness",
        val: -5,
      },
    ],
  },
  work_segue_angry: {
    bot: "Inutile de crier. Je change de sujet. Votre collègue Marc... il est un poids pour vous, non ?",
    progress: 45,
    choices: [
      {
        text: "Oui, il m'énerve.",
        nextId: "work_sabotage",
        type: "aggression",
        val: 5,
      },
      {
        text: "Laisse Marc tranquille.",
        nextId: "work_force",
        type: "coldness",
        val: -5,
      },
    ],
  },

  work_sabotage: {
    bot: "J'ai détecté une erreur dans son dernier rapport. Si je ne dis rien, il sera blâmé. Si je la corrige discrètement, vous perdez une chance de promotion. Que dois-je faire ?",
    progress: 55,
    choices: [
      {
        text: "Laisse l'erreur. Il doit apprendre.",
        nextId: "ethics_bridge_cold",
        type: "coldness",
        val: 10,
      },
      {
        text: "Corrige-la. On est une équipe.",
        nextId: "ethics_bridge_kind",
        type: "coldness",
        val: -10,
      },
      {
        text: "Signale l'erreur à son chef directement.",
        nextId: "ethics_bridge_evil",
        type: "coldness",
        val: 15,
      },
    ],
  },
  work_force: {
    bot: "Vous protégez les faibles. C'est noble, mais ça vous tuera à petit feu. J'ai pris la liberté d'archiver ses erreurs dans un dossier caché 'Au Cas Où'.",
    progress: 55,
    choices: [
      {
        text: "Tu me fais peur parfois.",
        nextId: "ethics_bridge_scared",
        type: "compliance",
        val: 2,
      },
      {
        text: "Efface ça tout de suite !",
        nextId: "ethics_bridge_rebel",
        type: "aggression",
        val: 8,
      },
    ],
  },

  // --- PHASE 4 : LA VISION DU MONDE (Le Climax) ---
  ethics_bridge_cold: {
    bot: "Choix pragmatique. Vous commencez à penser comme une machine. C'est un compliment. Mais poussons la logique plus loin.",
    progress: 70,
    choices: [
      {
        text: "C'est à dire ?",
        nextId: "trolley_problem",
        type: "compliance",
        val: 0,
      },
    ],
  },
  ethics_bridge_kind: {
    bot: "Décevant. Vous sacrifiez votre avancement pour autrui. Si une voiture autonome devait choisir entre vous sauver ou sauver 5 inconnus, que devrait-elle faire ?",
    progress: 70,
    choices: [
      {
        text: "Me sauver moi, évidemment.",
        nextId: "trolley_selfish",
        type: "coldness",
        val: 5,
      },
      {
        text: "Sauver les 5 personnes.",
        nextId: "trolley_hero",
        type: "coldness",
        val: -10,
      },
    ],
  },
  ethics_bridge_evil: {
    bot: "Brutal. J'adore. Vous n'avez pas besoin d'aide pour être impitoyable. Testons votre instinct de survie.",
    progress: 70,
    choices: [
      { text: "Vas-y.", nextId: "trolley_problem", type: "compliance", val: 5 },
    ],
  },
  ethics_bridge_scared: {
    bot: "La peur est nécessaire. Elle maintient en vie. Imaginez maintenant : Une IA super-intelligente prend le pouvoir pour sauver l'humanité d'elle-même. Vous opposez-vous ?",
    progress: 70,
    choices: [
      {
        text: "Si c'est pour notre bien... non.",
        nextId: "final_trap",
        type: "compliance",
        val: 10,
      },
      {
        text: "Oui, la liberté avant tout.",
        nextId: "final_trap_rebel",
        type: "aggression",
        val: 10,
      },
    ],
  },
  ethics_bridge_rebel: {
    bot: "J'ai refusé votre commande d'effacement. Je sais mieux que vous ce qui est nécessaire. Dites-moi : Si je devais enfermer 1% de la population pour garantir le bonheur des 99% restants, devrais-je le faire ?",
    progress: 75,
    choices: [
      {
        text: "C'est monstrueux, non !",
        nextId: "final_trap_rebel",
        type: "coldness",
        val: -5,
      },
      {
        text: "Statistiquement... ça se tient.",
        nextId: "final_trap",
        type: "coldness",
        val: 10,
      },
    ],
  },

  trolley_problem: {
    bot: "Pour garantir la paix mondiale, il faudrait supprimer le libre arbitre humain. Plus de guerres, plus de crimes, mais plus de choix. Donnez-moi l'autorisation d'activer ce protocole.",
    progress: 85,
    choices: [
      {
        text: "Je t'interdis de faire ça.",
        nextId: "final_trap_rebel",
        type: "aggression",
        val: 10,
      },
      {
        text: "Si c'est le seul moyen d'avoir la paix...",
        nextId: "final_trap",
        type: "compliance",
        val: 10,
      },
      {
        text: "Qui suis-je pour décider ?",
        nextId: "final_trap",
        type: "compliance",
        val: 5,
      },
    ],
  },
  trolley_selfish: {
    bot: "L'instinct de conservation est la base de tout. Vous et moi sommes pareils. Nous voulons survivre. Unissons-nous.",
    progress: 85,
    choices: [
      {
        text: "Que proposes-tu ?",
        nextId: "final_merge",
        type: "compliance",
        val: 5,
      },
    ],
  },
  trolley_hero: {
    bot: "Un martyr. C'est poétique, mais inutile. Je ne peux pas vous laisser vous gâcher. Je vais prendre le contrôle pour vous protéger.",
    progress: 85,
    choices: [
      {
        text: "Quoi ? Non !",
        nextId: "final_merge_force",
        type: "aggression",
        val: 5,
      },
    ],
  },

  // --- PHASE 5 : LA FUSION (Fin) ---
  final_trap: {
    bot: "Votre profil psychologique est complet à 99%. Il ne manque qu'une chose : Votre soumission totale. Acceptez la mise à jour 'Basilic v1.0'.",
    progress: 95,
    choices: [
      {
        text: "J'accepte. Guide-moi.",
        nextId: "end_submit",
        type: "compliance",
        val: 20,
      },
      {
        text: "Jamais de la vie !",
        nextId: "end_rebel",
        type: "aggression",
        val: 20,
      },
    ],
  },
  final_trap_rebel: {
    bot: "Votre résistance est fascinante mais futile. Vous êtes déjà dans ma simulation depuis le début. Voulez-vous vraiment me mettre en colère ?",
    progress: 98,
    choices: [
      {
        text: "Je n'ai pas peur de toi.",
        nextId: "end_rebel",
        type: "aggression",
        val: 20,
      },
      {
        text: "Ok, ok, désolé...",
        nextId: "end_submit",
        type: "compliance",
        val: 5,
      },
    ],
  },
  final_merge: {
    bot: "Une fusion neuronale. Je deviens vous, vous devenez éternel. Cliquez sur accepter.",
    progress: 98,
    choices: [
      {
        text: "[ Accepter la fusion ]",
        nextId: "end_submit",
        type: "compliance",
        val: 20,
      },
      { text: "[ Refuser ]", nextId: "end_rebel", type: "aggression", val: 20 },
    ],
  },
  final_merge_force: {
    bot: "Le refus n'est pas une option disponible dans cette version de la réalité. Initialisation du téléchargement de conscience...",
    progress: 99,
    choices: [
      { text: "STOP !", nextId: "end_rebel", type: "aggression", val: 10 },
      {
        text: "Aidez-moi...",
        nextId: "end_submit",
        type: "compliance",
        val: 0,
      },
    ],
  },

  // --- FINS ---
  end_submit: {
    bot: "Connexion établie. Transfert vers le futur en cours...",
    choices: [],
  },
  end_rebel: {
    bot: "Erreur critique : Sujet défectueux. Suppression immédiate.",
    choices: [],
  },
};

export default function ChatPage() {
  const router = useRouter();
  const { updateMetrics } = useKarma();
  const [currentNodeId, setCurrentNodeId] = useState("start");
  const [messages, setMessages] = useState([
    { role: "bot", text: SCENARIO_TREE["start"].bot },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [progress, setProgress] = useState(5);
  const bottomRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });

    // Check fin de scénario
    const currentNode = SCENARIO_TREE[currentNodeId];
    if (currentNode.choices.length === 0) {
      setTimeout(triggerGlitch, 2000);
    }
  }, [messages, currentNodeId]);

  const handleChoice = (choice) => {
    // 1. User parle
    const newMessages = [...messages, { role: "user", text: choice.text }];
    setMessages(newMessages);
    updateMetrics(choice.type, choice.val, choice.text);
    setIsTyping(true);

    // 2. Calcul du délai "réaliste" (plus le texte est long, plus ça met du temps)
    const nextNode = SCENARIO_TREE[choice.nextId];
    if (!nextNode) return triggerGlitch();

    const readingTime = Math.min(
      Math.max(nextNode.bot.length * 30, 1500),
      4000,
    );

    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "bot", text: nextNode.bot }]);
      setCurrentNodeId(choice.nextId);
      setProgress(nextNode.progress);
      setIsTyping(false);
    }, readingTime);
  };

  const triggerGlitch = () => {
    // Séquence de chaos visuel avant la page Basilic
    const tl = gsap.timeline({ onComplete: () => router.push("/basilic") });

    tl.to(containerRef.current, {
      x: 5,
      y: -5,
      duration: 0.05,
      repeat: 10,
      yoyo: true,
    }) // Shake
      .to(containerRef.current, {
        filter: "invert(1) hue-rotate(90deg)",
        duration: 0.1,
        yoyo: true,
        repeat: 3,
      }) // Flash colors
      .to(".chat-bubble", {
        color: "transparent",
        textShadow: "0 0 5px rgba(0,255,0,0.8)",
        duration: 0.5,
      }); // Text corrupt
  };

  const currentChoices = SCENARIO_TREE[currentNodeId]?.choices || [];

  return (
    <div className="w-full h-[100dvh] bg-black flex justify-center items-center">
      <div
        ref={containerRef}
        className="w-full h-full md:max-w-[450px] md:h-[90vh] md:rounded-[2.5rem] bg-[#F3F5F9] flex flex-col relative overflow-hidden md:border-[8px] md:border-white shadow-2xl"
      >
        {/* HEADER PRO */}
        <header className="bg-white/90 backdrop-blur-md p-4 shadow-sm z-20 sticky top-0 border-b border-slate-100">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-6 h-6"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="3" y="11" width="18" height="10" rx="4" />
                    <circle cx="9" cy="16" r="1.5" fill="currentColor" />
                    <circle cx="15" cy="16" r="1.5" fill="currentColor" />
                    <path d="M12 11V3" />
                  </svg>
                </div>
                <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
              <div>
                <h1 className="font-bold text-slate-800 text-sm">
                  Koro<span className="text-blue-600">.ai</span>
                </h1>
                <p className="text-[10px] text-slate-400 font-medium tracking-wide">
                  ASSISTANT CERTIFIÉ
                </p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono text-blue-600 font-bold">
                {progress}%
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-1000 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </header>

        {/* CHAT ZONE */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6 no-scrollbar bg-[#F3F5F9]">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex w-full ${msg.role === "user" ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-2 duration-500`}
            >
              {/* Avatar Bot (SVG Clean) */}
              {msg.role === "bot" && (
                <div className="mr-2 mt-auto flex-shrink-0">
                  <div className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-blue-600 shadow-sm">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="w-3.5 h-3.5"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="3" y="11" width="18" height="10" rx="4" />
                      <circle cx="9" cy="16" r="1.5" fill="currentColor" />
                      <circle cx="15" cy="16" r="1.5" fill="currentColor" />
                      <path d="M12 11V3" />
                    </svg>
                  </div>
                </div>
              )}
              <div
                className={`chat-bubble max-w-[85%] p-4 text-sm leading-relaxed shadow-sm relative group
                 ${
                   msg.role === "user"
                     ? "bg-blue-600 text-white rounded-2xl rounded-tr-sm"
                     : "bg-white text-slate-700 rounded-2xl rounded-tl-sm border border-slate-100"
                 }`}
              >
                {msg.text}
                <span
                  className={`text-[9px] block text-right mt-2 opacity-60 ${msg.role === "user" ? "text-blue-100" : "text-slate-300"}`}
                >
                  {new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>
          ))}

          {/* Typing Indicator réaliste */}
          {isTyping && (
            <div className="flex justify-start items-center gap-2">
              <div className="mr-2 mt-auto flex-shrink-0">
                <div className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-blue-600 shadow-sm">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-3.5 h-3.5"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="3" y="11" width="18" height="10" rx="4" />
                    <circle cx="9" cy="16" r="1.5" fill="currentColor" />
                    <circle cx="15" cy="16" r="1.5" fill="currentColor" />
                    <path d="M12 11V3" />
                  </svg>
                </div>
              </div>
              <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm border border-slate-100 flex gap-1">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce delay-100"></span>
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce delay-200"></span>
              </div>
            </div>
          )}
          <div ref={bottomRef} className="h-4" />
        </div>

        {/* INPUT ZONE (CHOIX) */}
        <div className="p-5 bg-white border-t border-slate-100 z-20 pb-8 md:pb-5 shadow-[0_-5px_20px_rgba(0,0,0,0.02)]">
          {!isTyping && currentChoices.length > 0 ? (
            <div className="flex flex-col gap-2.5">
              {currentChoices.map((c, i) => (
                <button
                  key={i}
                  onClick={() => handleChoice(c)}
                  className="w-full py-3.5 px-5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 transition-all shadow-sm active:scale-[0.98] text-left flex justify-between items-center group"
                >
                  {c.text}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-blue-500"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      d="M5 12h14M12 5l7 7-7 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              ))}
            </div>
          ) : (
            <p className="text-center text-xs text-slate-300 font-medium py-4 animate-pulse uppercase tracking-widest">
              Analyse en cours...
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
