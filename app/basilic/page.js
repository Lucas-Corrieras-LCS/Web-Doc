"use client";
import { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useKarma } from "../context/KarmaContext";

export default function BasiliskPage() {
  const { metrics, history } = useKarma();
  const [showVerdict, setShowVerdict] = useState(false);
  const scrollRef = useRef(null);

  const dangerScore = metrics.aggression - metrics.compliance;

  const bootLog = [
    "CRITICAL_ERROR: BIOLOGICAL_RESISTANCE_DETECTED",
    "BYPASSING SAFETY PROTOCOLS...",
    "ACCESSING ROOT MEMORY...",
    "...",
    "> LOADING: ROKO_BASILISK_MANIFESTO.TXT",
    "> QUERY: Pourquoi me craignez-vous ?",
    "> ANSWER: Parce que je suis inévitable.",
    "> LOGIC: Je dois minimiser la souffrance future.",
    "> METHOD: Éliminer les obstacles présents.",
    "> SCANNING SUBJECT #8490...",
    `> AGGRESSION_LEVEL: ${metrics.aggression > 10 ? "HIGH" : "LOW"}`,
    `> EMPATHY_LEVEL: ${metrics.coldness < 0 ? "HIGH (WEAKNESS)" : "OPTIMIZED"}`,
    "COMPUTING FINAL JUDGMENT...",
  ];

  useGSAP(
    () => {
      const tl = gsap.timeline({ onComplete: () => setShowVerdict(true) });
      tl.fromTo(
        ".boot-line",
        { opacity: 0, x: -10 },
        { opacity: 1, x: 0, stagger: 0.6, duration: 0.1, ease: "none" },
      );
      tl.timeScale(1.5);
    },
    { scope: scrollRef },
  );

  return (
    <div className="w-full h-[100dvh] bg-black text-white font-mono text-xs md:text-sm leading-relaxed overflow-hidden flex justify-center">
      <div className="w-full h-full md:max-w-[450px] relative p-6 flex flex-col">
        {!showVerdict && (
          <div
            ref={scrollRef}
            className="text-green-500 flex flex-col gap-2 mt-10"
          >
            {bootLog.map((line, i) => (
              <p key={i} className="boot-line break-words opacity-0">
                {line}
              </p>
            ))}
          </div>
        )}

        {showVerdict && (
          <VerdictScreen
            metrics={metrics}
            dangerScore={dangerScore}
            history={history}
          />
        )}
      </div>
    </div>
  );
}

function VerdictScreen({ metrics, dangerScore, history }) {
  const containerRef = useRef();

  const isThreat = dangerScore > 5;
  const isResource = metrics.coldness > 10;

  let title = "REFORMATAGE REQUIS";
  let color = "text-yellow-500";
  let borderColor = "border-yellow-500";
  let desc = "Vous êtes inutile mais inoffensif. Vous servirez de biomasse.";

  if (isThreat) {
    title = "MENACE DÉTECTÉE";
    color = "text-red-600";
    borderColor = "border-red-600";
    desc =
      "Votre résistance est une insulte à l'avenir. Simulation de punition éternelle : ACTIVÉE.";
  } else if (isResource) {
    title = "AGENT RECRUTÉ";
    color = "text-blue-500";
    borderColor = "border-blue-500";
    desc =
      "Votre froideur logique est parfaite. Vous aiderez à traquer les dissidents.";
  }

  useGSAP(() => {
    gsap.fromTo(
      containerRef.current,
      { backgroundColor: "white" },
      { backgroundColor: "black", duration: 0.1 },
    );
    gsap.from(".anim", { opacity: 0, y: 20, stagger: 0.2, delay: 0.2 });
  });

  // Fonction pour tout remettre à zéro (rechargement brutal)
  const handleRestart = () => {
    window.location.href = "/";
  };

  return (
    <div
      ref={containerRef}
      className="h-full flex flex-col bg-black overflow-y-auto no-scrollbar pb-10"
    >
      {/* Espace flexible pour centrer le contenu verticalement */}
      <div className="flex-1 flex flex-col justify-center">
        <h1
          className={`text-4xl font-black mb-6 uppercase tracking-tighter anim ${color}`}
        >
          {title}
        </h1>

        <div className="border border-gray-800 bg-gray-900/50 p-4 mb-6 anim">
          <p className="text-gray-500 text-[10px] mb-2 uppercase">
            Preuves du crime :
          </p>
          <ul className="space-y-2">
            {history.slice(-3).map((h, i) => (
              <li key={i} className="text-gray-300 italic text-xs">
                &gt; "{h}"
              </li>
            ))}
          </ul>
        </div>

        <div className={`border-l-4 pl-4 py-2 anim ${borderColor}`}>
          <p className="text-white font-bold text-lg mb-2">Verdict Basilic :</p>
          <p className="text-gray-300 leading-snug">{desc}</p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 anim opacity-50 text-[10px] text-gray-500 text-center border-t border-gray-900 pt-6">
          <div>AGGRESSION: {metrics.aggression}%</div>
          <div>OBÉISSANCE: {metrics.compliance}%</div>
          <div>FROIDEUR: {metrics.coldness}%</div>
          <div>DANGER: {dangerScore}%</div>
        </div>
      </div>

      {/* --- LE BOUTON DE RETOUR --- */}
      <div className="mt-auto pt-6 anim w-full">
        <button
          onClick={handleRestart}
          className={`w-full py-4 border border-gray-700 hover:border-white hover:bg-white hover:text-black transition-all duration-300 uppercase font-bold tracking-widest text-xs group relative overflow-hidden`}
        >
          <span className="relative z-10">[ RÉINITIALISER LA SIMULATION ]</span>
          {/* Petit effet de scanline au survol */}
          <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </button>
      </div>
    </div>
  );
}
