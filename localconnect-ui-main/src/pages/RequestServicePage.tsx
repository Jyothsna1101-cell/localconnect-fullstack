import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { AlertTriangle, MapPin, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories } from "@/data/mock";
import { toast } from "sonner";

export default function RequestServicePage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const providerId = searchParams.get("provider");

  const [form, setForm] = useState({
    serviceType: "",
    description: "",
    urgency: "normal" as "normal" | "emergency",
    location: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Service request submitted!", { description: "The provider will respond shortly." });
    navigate("/");
  };

  return (
    <div className="container max-w-xl py-8">
      <button onClick={() => navigate(-1)} className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <h1 className="text-2xl font-bold text-foreground">Request a Service</h1>
      <p className="mt-1 text-muted-foreground">Fill in the details and we'll match you with the right provider.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        {/* Service type */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">Service Type</label>
          <select
            value={form.serviceType}
            onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
            required
            className="w-full rounded-xl border bg-card px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="">Select a service</option>
            {categories.filter((c) => c !== "All").map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
            rows={4}
            placeholder="Describe the issue or service needed..."
            className="w-full rounded-xl border bg-card px-4 py-2.5 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
          />
        </div>

        {/* Urgency */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">Urgency</label>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setForm({ ...form, urgency: "normal" })}
              className={`flex-1 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                form.urgency === "normal" ? "border-primary bg-primary/10 text-primary" : "bg-card text-muted-foreground hover:bg-secondary"
              }`}
            >
              Normal
            </button>
            <button
              type="button"
              onClick={() => setForm({ ...form, urgency: "emergency" })}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                form.urgency === "emergency" ? "border-destructive bg-destructive/10 text-destructive" : "bg-card text-muted-foreground hover:bg-secondary"
              }`}
            >
              <AlertTriangle className="h-4 w-4" /> Emergency
            </button>
          </div>
        </div>

        {/* Location */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">Location</label>
          <div className="flex items-center gap-2 rounded-xl border bg-card px-4">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <input
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              required
              placeholder="Enter your address"
              className="w-full bg-transparent py-2.5 text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
        </div>

        <Button type="submit" className="w-full">Submit Request</Button>
      </form>
    </div>
  );
}
