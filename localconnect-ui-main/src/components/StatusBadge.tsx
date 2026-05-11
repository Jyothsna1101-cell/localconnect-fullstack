export function StatusBadge({ status }) {
  // safety check
  if (!status) {
    return (
      <span className="px-2 py-1 rounded text-xs bg-gray-100 text-gray-600">
        Unknown
      </span>
    );
  }

  // normalize (VERY IMPORTANT)
  const normalized = status.toLowerCase();

  const statusMap = {
    online: {
      label: "Available",
      bgClass: "bg-green-100 text-green-700",
    },
    offline: {
      label: "Offline",
      bgClass: "bg-gray-100 text-gray-600",
    },
    busy: {
      label: "Busy",
      bgClass: "bg-yellow-100 text-yellow-700",
    },
  };

  const current = statusMap[normalized];

  // fallback (prevents crash)
  if (!current) {
    return (
      <span className="px-2 py-1 rounded text-xs bg-gray-100 text-gray-600">
        {status}
      </span>
    );
  }

  return (
    <span className={`px-2 py-1 rounded text-xs font-medium ${current.bgClass}`}>
      {current.label}
    </span>
  );
}