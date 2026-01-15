/**
 * Service Card Component
 * Displays booking service information
 */
export default function ServiceCard({ service, onSelect }) {
  return (
    <button
      onClick={() => onSelect(service)}
      className="w-full bg-white rounded-xl shadow-sm border-2 border-gray-100 p-4 hover:border-nature-300 hover:shadow-md transition-all text-left"
    >
      <div className="flex items-start gap-4">
        <div className="text-4xl flex-shrink-0">{service.icon}</div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-gray-900 mb-1">
            {service.name}
          </h3>
          <p className="text-gray-600 text-sm mb-2">{service.description}</p>
          <div className="flex items-center justify-between mt-3">
            <span className="text-nature-600 font-semibold">
              KES {service.price.toLocaleString()}
            </span>
            <span className="text-gray-500 text-xs">{service.duration}</span>
          </div>
        </div>
      </div>
    </button>
  );
}
