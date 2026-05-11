import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getProviders } from "@/api/providerApi";

export default function ServiceListingPage() {
  const [allProviders, setAllProviders] = useState<any[]>([]);
  const [filteredProviders, setFilteredProviders] = useState<any[]>([]);
  const [selectedProvider, setSelectedProvider] = useState<any>(null);
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(true);

  // LOCATION
  const [location, setLocation] = useState({
    label: "Home",
    address: "BTM Layout, Bangalore",
  });

  const [showDropdown, setShowDropdown] = useState(false);

  const locations = [
    { label: "Home", address: "BTM Layout, Bangalore" },
    { label: "Work", address: "Electronic City, Bangalore" },
    { label: "Other", address: "Indiranagar, Bangalore" },
  ];

  // CATEGORY
  const [searchParams] = useSearchParams();
  const categoryFromURL = searchParams.get("cat") || "All";

  const [selectedCategory, setSelectedCategory] =
    useState(categoryFromURL);

  const categories = [
    "All",
    "Electrician",
    "Plumber",
    "Tutor",
    "Cleaner",
    "Carpenter",
    "Painter",
    "AC Repair",
    "Cook",
  ];

  // LOAD PROVIDERS FROM BACKEND
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getProviders();

        console.log("Fetched Providers:", data);

        setAllProviders(data);
      } catch (err) {
        console.error("Error fetching providers:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // URL CATEGORY SYNC
  useEffect(() => {
    setSelectedCategory(categoryFromURL);
  }, [categoryFromURL]);

  // FILTER PROVIDERS
  useEffect(() => {
    let filtered = allProviders;

    // CATEGORY FILTER
    if (selectedCategory !== "All") {
      filtered = filtered.filter((p) =>
        (p.category || p.service)
          ?.toLowerCase()
          .includes(selectedCategory.toLowerCase())
      );
    }

    // LOCATION FILTER
    const city = location.address
      .split(",")
      .pop()
      ?.trim()
      .toLowerCase();

    filtered = filtered.filter(
      (p) =>
        !p.location ||
        p.location.toLowerCase().includes(city || "")
    );

    setFilteredProviders(filtered);
  }, [selectedCategory, allProviders, location]);

  // LOADING
  if (loading) {
    return (
      <div className="p-10 text-center text-lg">
        Loading providers...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">

      {/* LOCATION */}
      <div className="mb-6 relative inline-block">
        <div
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow cursor-pointer hover:shadow-md transition"
        >
          <div className="text-blue-600 text-lg">📍</div>

          <div>
            <p className="font-semibold text-sm">
              {location.label}
            </p>

            <p className="text-xs text-gray-500">
              {location.address}
            </p>
          </div>
        </div>

        {showDropdown && (
          <div className="absolute mt-2 w-64 bg-white rounded-xl shadow-lg z-10">
            {locations.map((loc) => (
              <div
                key={loc.label}
                onClick={() => {
                  setLocation(loc);
                  setShowDropdown(false);
                }}
                className="px-4 py-3 hover:bg-gray-100 cursor-pointer"
              >
                <p className="font-medium">{loc.label}</p>

                <p className="text-sm text-gray-500">
                  {loc.address}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* HEADER */}
      <h1 className="text-4xl font-bold mb-8">
        Find Services
      </h1>

      {/* CATEGORY */}
      <div className="flex flex-wrap gap-3 mb-8">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setSelectedCategory(c)}
            className={`px-5 py-2 rounded-full transition ${
              selectedCategory === c
                ? "bg-blue-600 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* PROVIDERS */}
      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">

        {filteredProviders.map((p) => (
          <div
            key={p._id || p.id}
            className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition flex justify-between items-center"
          >

            <div className="flex gap-4 items-center">

              <img
                src={
                  p.image ||
                  "https://randomuser.me/api/portraits/men/32.jpg"
                }
                alt={p.name}
                className="w-16 h-16 rounded-full object-cover border"
              />

              <div>
                <h2 className="text-lg font-bold">
                  {p.name}

                  <span className="text-green-500 ml-1">
                    ✔
                  </span>
                </h2>

                <p className="text-gray-500 text-sm">
                  {p.category || p.service}
                </p>

                <div className="flex gap-3 text-xs mt-1 text-gray-600">
                  <span>⭐ {p.rating || 4.5}</span>

                  <span>
                    📍 {p.location || "Nearby"}
                  </span>
                </div>

                <p className="mt-1 font-semibold text-blue-600">
                  ₹{p.price || 200}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedProvider(p);
                setStep(1);
              }}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:scale-105 transition"
            >
              Book
            </button>

          </div>
        ))}

      </div>

      {/* EMPTY */}
      {filteredProviders.length === 0 && (
        <div className="text-center text-gray-500 mt-20">
          No providers found
        </div>
      )}

      {/* BOOKING MODAL */}
      {selectedProvider && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

          <div className="bg-white p-6 rounded-2xl w-[400px] shadow-xl">

            {/* STEP 1 */}
            {step === 1 && (
              <>
                <h2 className="text-xl font-bold mb-4">
                  Booking Summary
                </h2>

                <p>
                  Service: {selectedProvider.category || selectedProvider.service}
                </p>

                <p>
                  Base Price: ₹
                  {selectedProvider.price || 200}
                </p>

                <p>Platform Fee: ₹50</p>

                <p className="font-bold mt-2">
                  Total: ₹
                  {(selectedProvider.price || 200) + 50}
                </p>

                <button
                  onClick={() => setStep(2)}
                  className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg"
                >
                  Continue
                </button>
              </>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <>
                <h2 className="text-xl font-bold mb-4">
                  Chat
                </h2>

                <div className="border p-3 h-32 mb-3 overflow-y-auto rounded-lg">
                  <p>👋 Hi! I’m available.</p>
                </div>

                <input
                  className="w-full border p-2 rounded-lg"
                  placeholder="Type message..."
                />

                <button
                  onClick={() => setStep(3)}
                  className="mt-3 w-full bg-green-600 text-white py-2 rounded-lg"
                >
                  Confirm Booking
                </button>
              </>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <>
                <h2 className="text-green-600 text-xl font-bold">
                  ✅ Booking Confirmed!
                </h2>

                <p className="mt-2">
                  {selectedProvider.name} will contact you.
                </p>

                <button
                  onClick={() => {
                    setSelectedProvider(null);
                    setStep(0);
                  }}
                  className="mt-4 w-full bg-black text-white py-2 rounded-lg"
                >
                  Close
                </button>
              </>
            )}

          </div>
        </div>
      )}
    </div>
  );
}