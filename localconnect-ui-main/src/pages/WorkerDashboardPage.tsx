import { useState } from "react";
import { Check, X, Clock, User } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

type Status = "online" | "busy" | "offline";

interface Request {
  id: number;
  customer: string;
  service: string;
  urgency: "normal" | "emergency";
  time: string;
  status: "pending" | "accepted" | "rejected";
}

const initialRequests: Request[] = [
  { id: 1, customer: "Ananya M.", service: "Kitchen Sink Repair", urgency: "normal", time: "5 mins ago", status: "pending" },
  { id: 2, customer: "Karthik R.", service: "Bathroom Pipe Leak", urgency: "emergency", time: "12 mins ago", status: "pending" },
  { id: 3, customer: "Divya S.", service: "Water Heater Install", urgency: "normal", time: "1 hour ago", status: "accepted" },
];

export default function WorkerDashboardPage() {
  const [status, setStatus] = useState<Status>("online");
  const [requests, setRequests] = useState(initialRequests);

  const statuses: Status[] = ["online", "busy", "offline"];

  const handleAction = (id: number, action: "accepted" | "rejected") => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status: action } : r)));
    toast.success(action === "accepted" ? "Request accepted!" : "Request rejected.");
  };

  return (
    <div className="container max-w-2xl py-8">
      <h1 className="text-2xl font-bold text-foreground">Worker Dashboard</h1>
      <p className="mt-1 text-muted-foreground">Manage your availability and incoming requests</p>

      {/* Status toggle */}
      <div className="mt-8 rounded-2xl border bg-card p-5 shadow-card">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Your Status</p>
            <div className="mt-1"><StatusBadge status={status} /></div>
          </div>
          <div className="flex gap-2">
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={`rounded-full px-4 py-2 text-xs font-semibold capitalize transition-colors ${
                  status === s ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Requests */}
      <div className="mt-8">
        <h2 className="text-lg font-bold text-foreground">Incoming Requests</h2>
        <div className="mt-4 space-y-3">
          {requests.map((r) => (
            <div key={r.id} className="rounded-xl border bg-card p-4 shadow-card">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                    <User className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{r.customer}</p>
                    <p className="text-sm text-muted-foreground">{r.service}</p>
                    <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" /> {r.time}
                      {r.urgency === "emergency" && (
                        <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-[10px] font-semibold text-destructive">🚨 Emergency</span>
                      )}
                    </div>
                  </div>
                </div>
                {r.status === "pending" ? (
                  <div className="flex gap-2">
                    <Button size="icon" variant="outline" className="h-8 w-8 rounded-full" onClick={() => handleAction(r.id, "rejected")}>
                      <X className="h-4 w-4" />
                    </Button>
                    <Button size="icon" className="h-8 w-8 rounded-full" onClick={() => handleAction(r.id, "accepted")}>
                      <Check className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    r.status === "accepted" ? "bg-online/10 text-online" : "bg-destructive/10 text-destructive"
                  }`}>
                    {r.status === "accepted" ? "Accepted" : "Rejected"}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
