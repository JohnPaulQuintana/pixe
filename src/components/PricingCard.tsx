import React from "react";
import { CheckCircle, Star, Users, Gift } from "lucide-react";

interface PricingCardProps {
  title: string;
  price: string;
  description: string;
  credits: string[];
  sessionLength?: string;
  isPremium?: boolean;
  icon?: React.ReactNode; // icon for the top
}

const PricingCard: React.FC<PricingCardProps> = ({
  title,
  price,
  description,
  credits,
  sessionLength,
  isPremium = false,
  icon,
}) => {
  return (
    <div
      className={`flex flex-col justify-between p-6 rounded-xl shadow-lg transition transform hover:-translate-y-2 hover:shadow-2xl ${
        isPremium
          ? "bg-blue-600 text-white border-2 border-blue-700"
          : "bg-white text-gray-800"
      }`}
    >
      <div className="flex flex-col items-center text-center">
        {/* Top Icon */}
        {icon && (
          <div
            className={`mb-4 ${
              isPremium ? "text-white" : "text-blue-600"
            }`}
          >
            {icon}
          </div>
        )}

        {/* Title */}
        <h3 className={`text-3xl font-bold mb-2 ${isPremium ? "text-white" : ""}`}>
          {title}
        </h3>

        {/* Price */}
        <p
          className={`text-lg font-semibold mb-4 ${
            isPremium ? "text-blue-100" : "text-blue-600"
          }`}
        >
          {price}
        </p>

        {/* Description */}
        <p className={`mb-4 ${isPremium ? "text-blue-100" : "text-gray-600"}`}>
          {description}
        </p>

        {/* Credits */}
        <ul className="mb-4 space-y-2 text-left">
          {credits.map((credit, idx) => (
            <li key={idx} className="flex items-center gap-2">
              <CheckCircle
                size={20}
                className={`${isPremium ? "text-white" : "text-green-500"} flex-shrink-0`}
              />
              <span className={isPremium ? "text-blue-100" : ""}>{credit}</span>
            </li>
          ))}
        </ul>

        {/* Session length */}
        {sessionLength && (
          <p className={`text-sm ${isPremium ? "text-blue-100" : "text-gray-600"}`}>
            {sessionLength}
          </p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex flex-col gap-3">
        <button
          className={`px-4 py-2 rounded-lg font-medium transition ${
            isPremium
              ? "bg-white text-blue-600 hover:bg-blue-100"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          Start Free Trial
        </button>
        <button
          className={`px-4 py-2 rounded-lg font-medium transition ${
            isPremium
              ? "bg-white text-blue-600 hover:bg-blue-100"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          Purchase
        </button>
      </div>
    </div>
  );
};

export default PricingCard;
