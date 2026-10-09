import { useCallback, useRef, useEffect, useState } from "react";
import { RefreshCw, Ticket } from "lucide-react";

import api from "../../api/axios";
import socket from "../../api/socket";



import TicketFilters from "../../components/admin_ui/ticket_queue/TicketFilters";
import TicketTable from "../../components/admin_ui/ticket_queue/TicketTable";

const initialFilters = {
  search: "",
  status: "",
  priority: "",
  category: "",
  dateFrom: "",
  dateTo: "",
};

export default function AdminTicketQueue() {
  const [filters, setFilters] = useState(initialFilters);
  const [tickets, setTickets] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchTickets = useCallback(
    async (activeFilters = filters, isRefresh = false) => {
      setError("");

      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      try {
        const params = {};

        Object.entries(activeFilters).forEach(([key, value]) => {
          if (value.trim()) {
            params[key] = value.trim();
          }
        });

        const response = await api.get("/admin/tickets", { params });

        setTickets(response.data.tickets || []);
        setTotal(response.data.total ?? response.data.tickets?.length ?? 0);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load tickets. Please try again.",
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [filters],
  );

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const updateFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({ ...initialFilters });
  };

  const hasFilters = Object.values(filters).some(Boolean);

  const filtersRef = useRef(filters);
  const fetchTicketsRef = useRef(fetchTickets);

  filtersRef.current = filters;
  fetchTicketsRef.current = fetchTickets;

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) return;

    const refreshQueue = () => {
      fetchTicketsRef.current(filtersRef.current, true);
    };

    socket.on("ticket:created", refreshQueue);
    socket.on("ticket:updated", refreshQueue);
    socket.connect();

    return () => {
      socket.off("ticket:created", refreshQueue);
      socket.off("ticket:updated", refreshQueue);
      socket.disconnect();
    };
  }, []);

  return (
    <div className="min-h-full bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
              <Ticket size={16} />
              <span>Admin / Support</span>
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
              Ticket Queue
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Review and track author support requests.
            </p>
          </div>

          <button
            type="button"
            onClick={() => fetchTickets(filters, true)}
            disabled={loading || refreshing}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">
            {hasFilters ? "Matching tickets" : "Total tickets"}
          </p>

          <p className="mt-2 text-3xl font-semibold text-gray-900">
            {loading ? "—" : total}
          </p>

          <p className="mt-1 text-xs text-gray-500">
            Results from the support database
          </p>
        </div>

        <TicketFilters
          filters={filters}
          updateFilter={updateFilter}
          clearFilters={clearFilters}
          hasFilters={hasFilters}
          onApply={() => fetchTickets(filters)}
          loading={loading}
        />

        <TicketTable
          tickets={tickets}
          total={total}
          loading={loading}
          error={error}
          onRetry={() => fetchTickets(filters, true)}
        />
      </div>
    </div>
  );
}
