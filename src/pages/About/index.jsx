import React from "react";
import Banner from "../../components/Banner"; // if you already made a Banner component
import Card from "../../components/Card";     // if you already made Card component

export default function About() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-white py-16 text-center">
        <h1 className="text-5xl font-bold text-gray-900">ABOUT <span className="text-primary">US</span></h1>
        <p className="mt-4 text-gray-600">
          A modern platform to transform real estate connections
        </p>
        <div className="mt-6">
          <img
            src="https://via.placeholder.com/600x200" // replace with actual hero image
            alt="Hero"
            className="rounded-lg shadow-lg mx-auto"
          />
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-gray-900 text-white py-20 px-6 text-center">
        <h2 className="text-4xl font-bold mb-6">OUR STORY</h2>
        <p className="max-w-4xl mx-auto leading-relaxed text-lg">
          At Proplinx, we believe real estate should be question-free. Traditional property portals are expensive,
          cluttered, and filled with unverified leads. Owners struggle to connect with genuine agents, while
          agencies, advertising, and developers lack direct access to the agent community. We created Proplinx to
          deliver solutions for the modern property market. Our platform bridges owners, licensed agents, and
          developers into one verified ecosystem — where connections are authentic, affordable, and transparent.
        </p>
      </section>

      {/* Mission & Vision / Impact */}
      <section className="bg-white py-16 px-6 grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        <Card title="Mission & Vision">
          <p>
            We aim to simplify real estate by connecting owners, agents, and developers with trust and transparency.
          </p>
        </Card>
        <Card title="Our Impact">
          <ul className="list-disc pl-5 space-y-2">
            <li>1000+ Agents Verified</li>
            <li>500+ Successful Deals</li>
            <li>Nationwide Coverage</li>
          </ul>
        </Card>
      </section>

      {/* Our Values */}
      <section className="bg-gray-900 text-white py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">Our Values</h2>
        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <div className="p-6 bg-gray-800 rounded-lg">✅ Transparency</div>
          <div className="p-6 bg-gray-800 rounded-lg">🤝 Trust</div>
          <div className="p-6 bg-gray-800 rounded-lg">🚀 Innovation</div>
          <div className="p-6 bg-gray-800 rounded-lg">🌍 Growth</div>
        </div>
      </section>

      {/* Extra Cards (Market Today + How Proplinx Solves) */}
      <section className="bg-white py-16 px-6 grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        <Card title="The Market Today">
          <p>Traditional platforms are costly and inefficient, leaving agents and owners disconnected.</p>
        </Card>
        <Card title="How Proplinx Solves It">
          <p>By creating a verified ecosystem that ensures transparency, affordability, and genuine connections.</p>
        </Card>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 text-white py-20 text-center">
        <h2 className="text-4xl font-bold mb-6">BE PART OF THE FUTURE OF REAL ESTATE</h2>
        <button className="px-6 py-3 bg-primary text-white rounded-lg font-semibold shadow-lg hover:bg-primary/80">
          Get Started
        </button>
      </section>
    </div>
  );
}
