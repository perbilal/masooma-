export default function Banner({ title, subtitle }) {
    return (
      <section className="bg-indigo-600 text-white py-20 text-center">
        <h2 className="text-4xl font-bold mb-4">{title}</h2>
        <p className="text-lg opacity-90">{subtitle}</p>
      </section>
    );
  }
  