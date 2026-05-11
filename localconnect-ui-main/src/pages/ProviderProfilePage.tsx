import { useParams, Link } from "react-router-dom";
import { Star, MapPin, Shield, MessageCircle, ArrowLeft } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { providers } from "@/data/mock";

const mockReviews = [
  { id: 1, name: "Ananya M.", rating: 5, text: "Excellent work! Fixed the wiring issue in under an hour. Very professional.", date: "2 days ago" },
  { id: 2, name: "Karthik R.", rating: 4, text: "Good service, arrived on time. Would recommend to others.", date: "1 week ago" },
  { id: 3, name: "Divya S.", rating: 5, text: "Very knowledgeable and friendly. Fair pricing too!", date: "2 weeks ago" },
];

export default function ProviderProfilePage() {
  const { id } = useParams();
  const provider = providers.find((p) => p.id === id);

  if (!provider) {
    return (
      <div className="container py-16 text-center">
        <p className="text-lg text-muted-foreground">Provider not found.</p>
        <Button variant="outline" className="mt-4" asChild>
          <Link to="/services">Back to listing</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container max-w-3xl py-8">
      <Link to="/services" className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to providers
      </Link>

      {/* Profile header */}
      <div className="rounded-2xl border bg-card p-6 shadow-card">
        <div className="flex flex-col items-start gap-5 sm:flex-row">
          <img src={provider.avatar} alt={provider.name} className="h-24 w-24 rounded-2xl object-cover" />
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold text-foreground">{provider.name}</h1>
              {provider.verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                  <Shield className="h-3 w-3" /> Verified
                </span>
              )}
            </div>
            <p className="mt-1 text-muted-foreground">{provider.category}</p>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
              <span className="flex items-center gap-1 text-foreground">
                <Star className="h-4 w-4 fill-warning text-warning" />
                <span className="font-semibold">{provider.rating}</span>
                <span className="text-muted-foreground">({provider.reviews} reviews)</span>
              </span>
              <span className="flex items-center gap-1 text-muted-foreground">
                <MapPin className="h-4 w-4" /> {provider.distance}
              </span>
              <StatusBadge status={provider.status} />
            </div>
          </div>
        </div>
        <div className="mt-6 flex gap-3">
          <Button className="flex-1 gap-2" asChild>
            <Link to={`/request?provider=${provider.id}`}>Request Service</Link>
          </Button>
          <Button variant="outline" className="flex-1 gap-2" asChild>
            <Link to="/chat"><MessageCircle className="h-4 w-4" /> Chat</Link>
          </Button>
        </div>
      </div>

      {/* Services */}
      <div className="mt-8">
        <h2 className="text-lg font-bold text-foreground">Services Offered</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {["General Repair", "Installation", "Maintenance", "Emergency Service", "Consultation"].map((s) => (
            <span key={s} className="rounded-full bg-secondary px-3 py-1.5 text-sm font-medium text-foreground">{s}</span>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-8">
        <h2 className="text-lg font-bold text-foreground">Reviews</h2>
        <div className="mt-4 space-y-4">
          {mockReviews.map((r) => (
            <div key={r.id} className="rounded-xl border bg-card p-4">
              <div className="flex items-center justify-between">
                <span className="font-medium text-foreground">{r.name}</span>
                <span className="text-xs text-muted-foreground">{r.date}</span>
              </div>
              <div className="mt-1 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-3.5 w-3.5 ${i < r.rating ? "fill-warning text-warning" : "text-border"}`} />
                ))}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
