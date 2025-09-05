export default function Card({ title, description, price }) {
    return (
      <div className="border rounded-2xl shadow-md p-6 hover:shadow-lg transition bg-white">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        {price && <p className="text-2xl font-bold text-indigo-600">${price}</p>}
      </div>
    );
  }
  