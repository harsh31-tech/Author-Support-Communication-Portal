import {
  BookOpen,
  Check,
  Clock3,
  Plus,
  TrendingUp,
} from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/author_ui/Sidebar";
import MetricCard from "../../components/author_ui/MetricCard";
import BooksPanel from "../../components/BooksPanel";
import TicketsPanel from "../../components/TicketsPanel";
import api from "../../api/axios";
import socket from "../../api/socket";

export default function AuthorDashboard() {
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tickets, setTickets] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const fetchDashboard = useCallback(async (showLoading = false) => {
    try {
      if (showLoading) {
        setLoading(true);
        setError("");
      }

      const [dashboardResponse, ticketsResponse] = await Promise.all([
        api.get("/author/dashboard"),
        api.get("/author/tickets"),
      ]);

      setDashboard(dashboardResponse.data);
      setTickets(ticketsResponse.data.tickets ?? []);
    } catch (error) {
      console.error("DASHBOARD ERROR:", error);
      setError(error.response?.data?.message || "Failed to load dashboard");
    } finally {
      if (showLoading) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    fetchDashboard(true);
  }, [fetchDashboard]);

  useEffect(() => {
    if (!localStorage.getItem("token")) return;

    const handleTicketChange = () => {
      fetchDashboard(false);
    };

    // Register listeners before connecting.
    socket.on("ticket:updated", handleTicketChange);
    socket.on("ticket:created", handleTicketChange);

    socket.connect();

    return () => {
      socket.off("ticket:updated", handleTicketChange);
      socket.off("ticket:created", handleTicketChange);
      socket.disconnect();
    };
  }, [fetchDashboard]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  const productionBooks = dashboard.books.filter((book) =>
    book.status.startsWith("In Production"),
  ).length;

  return (
    <div className="min-h-screen bg-canvas">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        author={dashboard.author}
      />

      <div className="lg:ml-[248px]">
        <main className="mx-auto max-w-[1480px] px-4 pb-16 pt-7 sm:px-6 lg:px-9">
          <section className="mb-7 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 text-[10px] font-bold tracking-[1.3px] text-leaf">
                {new Date()
                  .toLocaleDateString("en-IN", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                  })
                  .toUpperCase()}
              </div>
              <h1 className="font-display text-[25px] font-medium tracking-[-.7px] sm:text-[27px]">
                Welcome Back, {dashboard.author.name.split(" ")[0]}
              </h1>
              <p className="mt-1.5 text-sm text-muted">
                Here’s the latest across your books and support requests.
              </p>
            </div>

            <button
              onClick={() => navigate("/author/tickets/new")}
              className="flex w-full items-center justify-center rounded-[7px] border border-leaf bg-leaf px-3.5 py-2.5 text-[13px] font-semibold text-black shadow-sm hover:bg-leaf-dark sm:w-auto"
            >
              <Plus size={17} className="mr-1.5" />
              Submit support query
            </button>
          </section>

          <section className="mb-[18px] grid grid-cols-2 gap-3 xl:grid-cols-4">
            <MetricCard
              title="Published books"
              value={dashboard.stats.publishedBooks}
              note={`${productionBooks} in production`}
              icon={<BookOpen size={17} />}
            />
            <MetricCard
              title="Copies sold"
              value={dashboard.stats.copiesSold.toLocaleString("en-IN")}
              positive
              icon={<TrendingUp size={17} />}
            />
            <MetricCard
              title="Total royalty"
              value={`₹${dashboard.stats.totalRoyalty.toLocaleString("en-IN")}`}
              icon={<Check size={17} />}
            />
            <MetricCard
              title="Royalty pending"
              value={`₹${dashboard.stats.royaltyPending.toLocaleString("en-IN")}`}
              warm
              icon={<Clock3 size={17} />}
            />
          </section>

          <section className="grid gap-[18px] xl:grid-cols-[2fr_1fr]">
            <BooksPanel books={dashboard.books} />
            <TicketsPanel tickets={tickets} />
          </section>
        </main>
      </div>
    </div>
  );
}
