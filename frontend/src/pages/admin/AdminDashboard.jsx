import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AlertTriangle,
  BookOpen,
  Check,
  Clock3,
  Ticket,
  UsersRound,
} from "lucide-react";

import api from "../../api/axios";
import Sidebar from "../../components/admin_ui/Sidebar";
import DashboardMetric from "../../components/admin_ui/DashboardMetric";
import PriorityBreakdown from "../../components/admin_ui/PriorityBreakdown";
import UrgentTickets from "../../components/admin_ui/UrgentTickets";
import Categories from "../../components/admin_ui/Categories";

export default function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  async function fetchDashboard() {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/admin/dashboard");
      setDashboard(response.data);
    } catch (err) {
      console.error("ADMIN DASHBOARD ERROR:", err);

      setError(
        err.response?.data?.message || "Failed to load admin dashboard.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f6f8f6] text-sm text-[#66716b]">
        Loading admin dashboard...{" "}
      </div>
    );
  }

  if (error) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f6f8f6] p-6">
        {" "}
        <div className="max-w-md rounded-xl border border-[#dfe5e1] bg-white p-6 text-center">
          {" "}
          <AlertTriangle className="mx-auto mb-3 text-[#ad3636]" size={28} />
          <h1 className="text-lg font-semibold">Unable to load dashboard</h1>
          <p className="mt-2 text-sm text-[#66716b]">{error}</p>
          <button
            onClick={fetchDashboard}
            className="mt-5 rounded-lg bg-[#2d6a4f] px-4 py-2 text-sm font-semibold text-white hover:bg-[#22543d]"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  const stats = dashboard?.stats || {};

  return (
    <div className="min-h-screen bg-[#f6f8f6] text-[#18211c]">
      {" "}
      <Sidebar />
      <div className="ml-[248px] min-h-screen">
        <main>
          <div className="mx-auto max-w-[1480px] px-8 pb-12 pt-8">
            <div className="mb-7 flex items-end justify-between gap-6">
              <div>
                <div className="mb-2 text-[10px] font-bold uppercase tracking-[1.3px] text-[#2d6a4f]">
                  Support operations
                </div>

                <h1 className="text-[27px] leading-[1.2] tracking-[-.7px]">
                  Admin Dashboard
                </h1>

                <p className="mt-1.5 text-sm text-[#66716b]">
                  Here’s what needs your attention today.
                </p>
              </div>

              <button
                onClick={() => navigate("/admin/tickets")}
                className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded-[7px] border border-[#2d6a4f] bg-[#2d6a4f] px-3.5 text-[13px] font-semibold text-white hover:bg-[#22543d]"
              >
                <Ticket size={15} />
                Open ticket queue
              </button>
            </div>

            <div className="mb-[18px] grid grid-cols-4 gap-3">
              <DashboardMetric
                label="Total tickets"
                value={stats.totalTickets}
                detail="All support tickets"
                icon={<Ticket size={16} />}
              />

              <DashboardMetric
                label="Open"
                value={stats.openTickets}
                detail="Awaiting action"
                tone="warm"
                icon={<AlertTriangle size={16} />}
              />

              <DashboardMetric
                label="In progress"
                value={stats.inProgressTickets}
                detail="Being handled"
                icon={<Clock3 size={16} />}
              />

              <DashboardMetric
                label="Resolved"
                value={stats.resolvedTickets}
                detail="Resolved tickets"
                icon={<Check size={16} />}
              />

              <DashboardMetric
                label="High & critical"
                value={stats.highPriorityTickets}
                detail="Active high-priority tickets"
                tone="danger"
                icon={<AlertTriangle size={16} />}
              />

              <DashboardMetric
                label="Authors"
                value={stats.totalAuthors}
                detail="Registered author profiles"
                icon={<UsersRound size={16} />}
              />

              <DashboardMetric
                label="Books"
                value={stats.totalBooks}
                detail="Books in the database"
                icon={<BookOpen size={16} />}
              />
            </div>

            <div className="grid grid-cols-[2fr_1fr] items-start gap-[18px]">
              <UrgentTickets
                tickets={dashboard?.urgentTickets || []}
                onOpenQueue={() => navigate("/admin/tickets")}
              />

              <PriorityBreakdown
                breakdown={dashboard?.priorityBreakdown || []}
                totalTickets={stats.totalTickets || 0}
              />

              <Categories
                breakdown={dashboard?.categoryBreakdown || []}
                totalTickets={stats.totalTickets || 0}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
