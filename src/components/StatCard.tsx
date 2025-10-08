import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface StatCardProps {
  icon: React.ReactNode;
  count: number;
  label: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, count, label }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!cardRef.current || !countRef.current) return;

    // Fade in card
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    );

    // Count animation with + sign
    let obj = { val: 0 };
    gsap.to(obj, {
      val: count,
      duration: 2,
      ease: "power1.out",
      onUpdate: () => {
        if (countRef.current)
          countRef.current.textContent = `${Math.floor(obj.val)}+`;
      },
    });
  }, [count]);

  return (
    <div
      ref={cardRef}
      className="flex gap-4 items-center justify-center bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition"
    >
      <div className="text-blue-600 text-4xl bg-gray-100 p-2 rounded-lg">{icon}</div>
      <div className="flex flex-col items-start text-start">
        <span ref={countRef} className="text-xl font-bold text-gray-800">0+</span>
        <span className="text-gray-600 font-medium text-sm">{label}</span>
      </div>
    </div>
  );
};

export default StatCard;
