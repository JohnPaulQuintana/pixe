import Hero from "../../components/Hero";
import { Users, CheckCircle, Smile, BookOpen, Star, Gift } from "lucide-react";
import StatCard from "../../components/StatCard";
import WhatWeOffer from "../../components/WhatWeOffer";
import PricingCard from "../../components/PricingCard";

const LandingPage = () => {
  const stats = [
    { icon: <Users />, count: 120, label: "Annual Partners" },
    { icon: <CheckCircle />, count: 500, label: "Completed Projects" },
    { icon: <Smile />, count: 1000, label: "Happy Customers" },
    { icon: <BookOpen />, count: 50, label: "Research Work" },
  ];

  const starterCredits = [
    "US Starter Pack: 6 credits (3 hrs) — $75 (~$25/hr)",
    "PH Starter: 5 credits — ₱750 (₱150/credit)",
    "1:1 tutoring — 30 or 60 minutes"
  ];
  const standardCredits = [
    "US: 12 credits (6 hrs) — $132 (~$22/hr)",
    "Progress dashboard & priority booking",
    "Test prep & ESL options"
  ];
  const familyCredits = [
    "US Family: 20 credits (10 hrs) — $180 (~$18/hr)",
    "US Family Plus: 30 credits (15 hrs) — $450 (~$15/hr)",
    "PH Family: 40 credits — ₱5,000 (₱125/credit)"
  ];

  return (
    <div className="overflow-x-hidden">
      <Hero />

      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <StatCard
                key={index}
                icon={stat.icon}
                count={stat.count}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="">
        <WhatWeOffer />
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800">
              Pricing & Credits
            </h2>
            <p className="text-xl">Buy credits to book tutoring sessions that fit your child's needs.</p>
            <p className="text-xl">Every enrollment helps fund sponsorships for learners in need.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <PricingCard
              title="Starter"
              price="From $30 / session (US)"
              description="Ideal for trials & short-term"
              credits={starterCredits}
              sessionLength=""
              isPremium={false} // makes it look premium
              icon={<Star size={40} />} // top icon for Starter
            />
            <PricingCard
              title="Standard"
              price="Ongoing support — best value"
              description="Family & small-group friendly"
              credits={standardCredits}
              sessionLength=""
              isPremium={true} // makes it look premium
              icon={<Users size={40} />} // top icon for Standard
            />
            <PricingCard
              title="Family"
              price="Save more — siblings & groups"
              description="Bulk credits, shared"
              credits={familyCredits}
              sessionLength=""
              isPremium={false} // makes it look premium
              icon={<Gift size={40} />} // top icon for Family
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
