import { Link } from "react-router-dom";

export function CategoryCard({ icon: Icon, label, count, href, image }) {
  return (
    <Link to={href}>
      <div
        className="relative rounded-xl p-4 overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl"
        style={{
          backgroundImage: `url(${image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* 🔥 GRADIENT OVERLAY (PRO LOOK) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>

        {/* CONTENT */}
        <div className="relative z-10 flex flex-col items-center text-white">
          <div className="bg-white/20 p-2 rounded-lg backdrop-blur">
            <Icon className="h-5 w-5" />
          </div>

          <p className="mt-2 font-medium">{label}</p>
          <p className="text-xs text-gray-200">{count} available</p>
        </div>
      </div>
    </Link>
  );
}