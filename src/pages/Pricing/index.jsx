import Banner from "../../components/Banner";
import Card from "../../components/Card";
import React from "react";

export default function Pricing() {
  const plans = [
    {
      title: "Owners (Property Owners)",
      price: "Free",
      description: "",
      features: [
        "Unlimited property listings",
        "Title deed verification & Verified Owner Badge",
        "Messaging with verified agents",
      ],
      button: "List Your Property Free",
    },
    {
      title: "Agents (Real Estate Agents)",
      price: "AED 300–500 / month",
      description: "",
      features: [
        "Access to verified property owners",
        "Developer project campaigns & brochures",
        "Performance dashboard (clients, deals, leads)",
        "Messaging & scheduling tools",
      ],
      button: "Start Free Trial",
    },
    {
      title: "Developers (Real Estate Developers)",
      price: "% fee from each sold unit",
      description: "",
      features: [
        "Upload projects & brochures",
        "Blast campaigns directly to agents",
        "Commission transparency & tracking",
        "Dedicated developer dashboard",
      ],
      button: "Add Project",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-20 px-6">
      <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
        Pricing Tiers
      </h2>

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-3 gap-20 max-w-6xl mx-auto">
        {plans.map((plan, idx) => (
          <div
            key={idx}
            className="bg-white border rounded-2xl shadow-lg p-8 flex flex-col items-center"
          >
            {/* Icon placeholder */}
            <div className="w-12 h-12 mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">🏠</span>
            </div>

            {/* Title & Price */}
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {plan.title}
            </h3>
            <p className="text-lg font-bold text-red-600 mb-6">{plan.price}</p>

            {/* Features */}
            <ul className="text-gray-700 text-left space-y-3 mb-8">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center">
                  <span className="text-green-600 mr-2">●</span> {feature}
                </li>
              ))}
            </ul>

            {/* Button */}
            <button className="mt-auto w-full bg-green-100 hover:bg-green-200 text-green-700 font-semibold py-2 rounded-lg transition">
              {plan.button}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
