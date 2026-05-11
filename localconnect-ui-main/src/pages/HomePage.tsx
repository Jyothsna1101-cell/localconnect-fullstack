import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin, ChevronDown } from "lucide-react";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("Bangalore, India");
  const [showDropdown, setShowDropdown] = useState(false);

  const navigate = useNavigate();

  const handleSearch = (e: any) => {
    e.preventDefault();
    navigate(`/services?q=${search}`);
  };

  const locations = [
    "Bangalore, India",
    "Hyderabad, India",
    "Chennai, India",
    "Mumbai, India",
  ];

  const categories = [
    {
      name: "Electrician",
      image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789",
    },
    {
      name: "Plumber",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    },
    {
      name: "Tutor",
      image: "https://images.unsplash.com/photo-1584697964358-3e14ca57658b",
    },
    {
      name: "Cleaner",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952",
    },
    {
      name: "Carpenter",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e",
    },
    {
      name: "Painter",
      image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828",
    },
    {
      name: "AC Repair",
      image: "https://images.unsplash.com/photo-1581574206481-1dacc8b6a9d3",
    },
    {
      name: "Cook",
      image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      {/* HERO */}
      <div className="text-center py-20 px-6 bg-gradient-to-br from-blue-50 to-purple-50">

        {/* LOCATION DROPDOWN */}
        <div className="relative inline-block mb-4">
          <div
            onClick={() => setShowDropdown(!showDropdown)}
            className="inline-flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-full text-blue-600 cursor-pointer hover:bg-blue-200 transition"
          >
            <MapPin size={14} />
            {location}
            <ChevronDown size={16} />
          </div>

          {showDropdown && (
            <div className="absolute mt-2 w-48 bg-white rounded-xl shadow-lg text-left z-10">
              {locations.map((loc) => (
                <div
                  key={loc}
                  onClick={() => {
                    setLocation(loc);
                    setShowDropdown(false);
                  }}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  {loc}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* TITLE */}
        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          Find trusted help,{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            near you
          </span>
        </h1>

        <p className="mt-4 text-gray-600 text-lg">
          Connect with verified professionals instantly
        </p>

        {/* SEARCH */}
        <form
          onSubmit={handleSearch}
          className="mt-8 max-w-xl mx-auto flex bg-white shadow-lg rounded-2xl p-2"
        >
          <Search className="ml-3 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-3 outline-none"
            placeholder="Search services..."
          />
          <button className="bg-blue-600 text-white px-6 py-2 rounded-xl">
            Search
          </button>
        </form>
      </div>

      {/* CATEGORIES */}
      <div className="px-10 py-16">
        <h2 className="text-3xl font-bold mb-8">Browse Categories</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.name}
              onClick={() => navigate(`/services?cat=${cat.name}`)}
              className="relative h-56 rounded-3xl overflow-hidden cursor-pointer group shadow-lg hover:shadow-2xl transition"
            >
              <img
                src={cat.image}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

              <div className="absolute bottom-4 left-4">
                <h2 className="text-white text-xl font-bold">
                  {cat.name}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}