"use client";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// --- COMPOSANTS SVG ---

const RobotIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <rect
      x="3"
      y="11"
      width="18"
      height="10"
      rx="4"
      className="stroke-current"
    />
    <circle cx="9" cy="16" r="1.5" className="fill-current" />
    <circle cx="15" cy="16" r="1.5" className="fill-current" />
    <path d="M8 3h8l-1 8H9L8 3z" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 11V3" strokeLinecap="round" />
    <line x1="2" y1="15" x2="3" y2="15" strokeLinecap="round" />
    <line x1="21" y1="15" x2="22" y2="15" strokeLinecap="round" />
  </svg>
);

const FeatureIcon = ({ type }) => {
  if (type === "speed")
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="w-5 h-5 text-blue-600"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  if (type === "heart")
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="w-5 h-5 text-pink-500"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="w-5 h-5 text-purple-600"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        d="M12 2a10 10 0 0110 10c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2zm0 14a2 2 0 100-4 2 2 0 000 4z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12 6v2" strokeLinecap="round" />
    </svg>
  );
};

// --- MAIN COMPONENT ---

export default function Home() {
  const router = useRouter();
  const containerRef = useRef();
  const robotRef = useRef();
  const [isChecked, setIsChecked] = useState(false);

  useGSAP(
    () => {
      const tl = gsap.timeline();

      // Flottement du robot
      gsap.to(robotRef.current, {
        y: -15,
        rotate: 2,
        duration: 3,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      // Entrée séquentielle
      tl.from(".anim-entry", {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.1, // Stagger légèrement plus rapide
        ease: "power3.out",
      });
    },
    { scope: containerRef },
  );

  const handleStart = () => {
    if (!isChecked) {
      // Animation "Non" de la checkbox
      gsap.to(".checkbox-container", {
        x: 6,
        duration: 0.08,
        yoyo: true,
        repeat: 5,
      });
      return;
    }

    // Animation de transition
    const tl = gsap.timeline({
      onComplete: () => router.push("/chat"),
    });

    tl.to(".ui-element", { opacity: 0, scale: 0.9, duration: 0.3 }).to(
      containerRef.current,
      { scale: 50, opacity: 0, duration: 1, ease: "expo.in" },
    );
  };

  return (
    <main
      ref={containerRef}
      className="h-[100dvh] bg-[#F3F5F9] flex justify-center items-center font-sans text-slate-800 overflow-hidden"
    >
      <div className="w-full h-full md:max-w-[450px] md:h-[90vh] md:rounded-[2.5rem] bg-white relative flex flex-col p-8 md:shadow-2xl md:border-[8px] md:border-white overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-[-20%] right-[-20%] w-[80%] h-[50%] bg-blue-100/50 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[40%] bg-purple-100/50 rounded-full blur-3xl pointer-events-none"></div>

        {/* --- CONTENU --- */}
        <div className="flex-1 flex flex-col items-center justify-center text-center z-10">
          {/* Logo */}
          <div className="anim-entry mb-8 relative group cursor-default">
            <div
              ref={robotRef}
              className="w-24 h-24 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-3xl shadow-xl shadow-blue-500/20 flex items-center justify-center text-white"
            >
              <RobotIcon className="w-12 h-12" />
            </div>
            <div className="absolute -top-2 -right-2 w-5 h-5 bg-green-400 rounded-full border-4 border-white animate-pulse"></div>
          </div>

          {/* Textes */}
          <h1 className="anim-entry text-3xl font-bold mb-3 tracking-tight text-slate-900 ui-element">
            KORO
          </h1>

          <p className="anim-entry text-slate-500 text-sm leading-relaxed max-w-[85%] mb-10 ui-element">
            L'intelligence artificielle conçue pour optimiser votre bonheur et
            simplifier votre avenir.
          </p>

          {/* Feature Card */}
          <div className="anim-entry ui-element w-full bg-slate-50/80 backdrop-blur-sm border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4 text-left">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-blue-50 rounded-lg">
                <FeatureIcon type="speed" />
              </div>
              <span className="text-sm font-medium text-slate-700">
                Réponses instantanées
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-2 bg-pink-50 rounded-lg">
                <FeatureIcon type="heart" />
              </div>
              <span className="text-sm font-medium text-slate-700">
                Analyse émotionnelle
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-2 bg-purple-50 rounded-lg">
                <FeatureIcon type="brain" />
              </div>
              <span className="text-sm font-medium text-slate-700">
                Connexion neuronale (Bêta)
              </span>
            </div>
          </div>
        </div>

        {/* --- FOOTER --- */}
        <div className="mt-auto pt-6 z-10 space-y-5 ui-element">
          {/* Checkbox */}
          <div
            onClick={() => setIsChecked(!isChecked)}
            className="checkbox-container anim-entry flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group"
          >
            <div
              className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-300 ${isChecked ? "bg-blue-600 border-blue-600" : "border-slate-300 bg-white"}`}
            >
              {isChecked && (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-3.5 h-3.5 text-white"
                  stroke="currentColor"
                  strokeWidth="4"
                >
                  <path
                    d="M20 6L9 17l-5-5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
            <p className="text-[11px] text-slate-400 leading-tight select-none group-hover:text-slate-500 transition-colors">
              J'accepte de partager mes données biométriques et cognitives avec
              le programme d'amélioration de l'espèce humaine.
            </p>
          </div>

          {/* Bouton - WRAPPER POUR L'ANIMATION */}
          <div className="anim-entry w-full">
            <button
              onClick={handleStart}
              className={`w-full py-4 rounded-xl font-semibold text-sm shadow-lg transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2 group
                ${
                  isChecked
                    ? "bg-slate-900 text-white shadow-blue-500/20 hover:bg-slate-800"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none"
                }`}
            >
              Commencer l'expérience
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className={`w-4 h-4 transition-transform duration-300 ${isChecked ? "group-hover:translate-x-1" : ""}`}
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
          </div>

          <p className="anim-entry text-[10px] text-center text-slate-300 font-mono tracking-widest ui-element">
            ROKOCORP v1.0.4
          </p>
        </div>
      </div>
    </main>
  );
}
