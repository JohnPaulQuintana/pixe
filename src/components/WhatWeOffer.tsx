import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { BookOpen, Users, CheckSquare } from "lucide-react";

const WhatWeOffer = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const offers = [
    {
      icon: <BookOpen />,
      title: "Tutoring",
      description: "Personalized sessions, 30 and 60 minutes. ESL included.",
    },
    {
      icon: <Users />,
      title: "Small Group Sessions",
      description: "Collaborative learning for 5–10 students (2 credits / 1 hr class).",
    },
    {
      icon: <CheckSquare />,
      title: "Test Prep",
      description: "SAT, ACT, and local exams.",
    },
  ];

  useEffect(() => {
    // Animate header
    if (sectionRef.current) {
      gsap.fromTo(
        sectionRef.current.querySelectorAll("span, h2"),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: "power3.out" }
      );
    }

    // Animate cards
    cardsRef.current.forEach((card, idx) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 0.2 * idx }
      );
    });

    // Animate button
    if (buttonRef.current) {
      gsap.fromTo(
        buttonRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.6 + offers.length * 0.2, ease: "power3.out" }
      );
    }
  }, []);

  return (
    <section ref={sectionRef} className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <span className="text-blue-600 font-semibold uppercase tracking-wide">
          What We Offer
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mt-2 mb-12">
          Personalized tutoring for every learner
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {offers.map((offer, idx) => (
            <div
              key={idx}
              ref={(el) => {
                if (el) cardsRef.current[idx] = el;
              }}
              className="flex flex-col items-center text-center p-6 bg-white shadow-md rounded-xl hover:shadow-xl transition opacity-100"
            >
              <div className="text-blue-600 text-4xl mb-4">{offer.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{offer.title}</h3>
              <p className="text-gray-600 text-sm">{offer.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <button
            ref={buttonRef}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
          >
            See Pricing & Credits
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhatWeOffer;
