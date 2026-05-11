import { Button } from "@/components/ui/button";
import { useState } from "react";

export function ProviderCard({ provider, location }) {
  const [open, setOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  // ✅ NEW: Chat state
  const [chatMessages, setChatMessages] = useState<string[]>([]);
  const [chatInput, setChatInput] = useState("");

  const travelCharge = 50;
  const platformFee = 20;
  const total = provider.basePrice + travelCharge + platformFee;

  const handleConfirm = () => {
    setConfirmed(true);
    setTimeout(() => {
      setOpen(false);
      setConfirmed(false);
      setChatMessages([]); // reset chat
    }, 2000);
  };

  // ✅ Chat send
  const sendMessage = () => {
    if (!chatInput.trim()) return;

    setChatMessages((prev) => [...prev, "You: " + chatInput]);

    setTimeout(() => {
      setChatMessages((prev) => [...prev, "Provider: Sure, I can help!"]);
    }, 800);

    setChatInput("");
  };

  // ✅ Background image logic
  const getBgImage = () => {
    if (provider.category === "Electrician")
      return "https://images.unsplash.com/photo-1581578731548-c64695cc6952";
    if (provider.category === "Plumber")
      return "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39";
    if (provider.category === "Cleaner")
      return "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b";

    return "https://images.unsplash.com/photo-1596495577886-d920f1fb7238";
  };

  return (
    <>
      {/* ✅ CARD WITH BACKGROUND IMAGE */}
      <div
        className="relative rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
        style={{
          backgroundImage: `url(${getBgImage()})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* content */}
        <div className="relative z-10 p-4 text-white">
          <div className="flex items-center gap-4">
            <img
              src={provider.image}
              alt={provider.name}
              className="w-16 h-16 rounded-full object-cover border"
            />

            <div className="flex-1">
              <h3 className="font-semibold text-lg">
                {provider.name} <span className="text-blue-300">✔</span>
              </h3>

              <p className="text-sm text-gray-200">{provider.category}</p>

              <div className="text-sm text-gray-200">
                ⭐ {provider.rating} ({provider.reviews}) • 📍 {provider.distance} km
              </div>

              <div className="text-sm font-medium mt-1">
                💰 Starts from ₹{provider.basePrice}
              </div>

              <div className="text-xs text-gray-300 mt-1">
                Delivering to: <b>{location}</b>
              </div>
            </div>

            <span className="text-green-300 text-sm">Available</span>
          </div>

          <div className="flex gap-2 mt-4">
            <Button variant="outline" className="w-full text-black">
              View Profile
            </Button>

            <Button className="w-full" onClick={() => setOpen(true)}>
              Book Now
            </Button>
          </div>
        </div>
      </div>

      {/* ✅ MODAL WITH CHAT + BOOKING */}
      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-4 rounded-xl w-80 shadow-lg">

            {!confirmed ? (
              <>
                <h3 className="text-lg font-bold mb-2">Chat with Provider</h3>

                {/* CHAT BOX */}
                <div className="h-32 overflow-y-auto border p-2 rounded text-sm mb-2">
                  {chatMessages.length === 0 && (
                    <p className="text-gray-400">Start conversation...</p>
                  )}
                  {chatMessages.map((msg, i) => (
                    <div key={i}>{msg}</div>
                  ))}
                </div>

                {/* INPUT */}
                <div className="flex gap-2 mb-3">
                  <input
                    className="border p-1 flex-1 rounded"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Type message..."
                  />
                  <button
                    onClick={sendMessage}
                    className="bg-blue-600 text-white px-2 rounded"
                  >
                    Send
                  </button>
                </div>

                {/* BOOKING SUMMARY */}
                <h3 className="text-md font-bold mb-2">Booking Summary</h3>

                <p className="text-sm mb-2">
                  Location: <b>{location}</b>
                </p>

                <div className="text-sm space-y-2">
                  <div className="flex justify-between">
                    <span>Base Charge</span>
                    <span>₹{provider.basePrice}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Travel Charge</span>
                    <span>₹{travelCharge}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Platform Fee</span>
                    <span>₹{platformFee}</span>
                  </div>

                  <hr />

                  <div className="flex justify-between font-bold">
                    <span>Total</span>
                    <span>₹{total}</span>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => setOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button className="w-full" onClick={handleConfirm}>
                    Confirm
                  </Button>
                </div>
              </>
            ) : (
              <div className="text-center">
                <h3 className="text-lg font-bold text-green-600 mb-2">
                  Booking Confirmed ✅
                </h3>
                <p className="text-sm text-gray-600">
                  Service booked for <b>{location}</b>
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}