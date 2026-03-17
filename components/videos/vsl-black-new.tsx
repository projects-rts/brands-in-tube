import { useEffect } from "react";

export default function VSLBlackNew() {
  useEffect(() => {
    const loadPlayerScript = () => {
      if (document.querySelector('script[src*="69b3663c243e791f072a07e7"]')) return;
      const script = document.createElement("script");
      script.src = "https://scripts.converteai.net/6eb953a7-cec3-42d8-b5e5-8ef699db9576/players/69b3663c243e791f072a07e7/v4/player.js";
      script.async = true;
      script.onload = () => {
        console.log("Player script loaded successfully");
      };
      script.onerror = () => {
        console.error("Failed to load player script");
      };
      document.head.appendChild(script);
    };

    loadPlayerScript();

    return () => {
      const existingScript = document.querySelector('script[src*="69b3663c243e791f072a07e7"]');
      if (existingScript) {
        existingScript.remove();
      };
    };
  }, []);

  return (
    // @ts-expect-error - Player script is not defined in the global scope
    <vturb-smartplayer 
      id="vid-69b3663c243e791f072a07e7"
      style={{ 
        width: "100%",
        margin: "0 auto", 
        display: "block",
        "--player-border-radius": "12px",
      }} 
    />
  );

};