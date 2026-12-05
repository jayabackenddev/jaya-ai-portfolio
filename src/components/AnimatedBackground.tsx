
import { useEffect, useState } from "react";

export default function AnimatedBackground() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPosition({
        x: (e.clientX / window.innerWidth - 0.5) * 25,
        y: (e.clientY / window.innerHeight - 0.5) * 25
      });
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="animated-background">
      <div className="bg-orb orb-one"
        style={{ transform: `translate(${position.x}px, ${position.y}px)` }} />
      <div className="bg-orb orb-two"
        style={{ transform: `translate(${-position.x}px, ${-position.y}px)` }} />
      <div className="bg-orb orb-three" />
      <div className="background-grid" />
    </div>
  );
}
