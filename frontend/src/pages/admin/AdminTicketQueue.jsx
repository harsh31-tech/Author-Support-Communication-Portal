import { useCallback, useEffect, useState } from "react";
import {
  Search,
  RefreshCw,
  Ticket,
  CalendarDays,
  X,
  AlertCircle,
} from "lucide-react";

// Change this import to the Axios instance used by your application.
// It should already attach the JWT authorization token.
import api from "../../api/axios";

const STATUSES = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"];

const PRIORITIES = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];

const CATEGORIES = [
  "ROYALTY_PAYMENTS",
  "ISBN_METADATA",
  "PRINTING_QUALITY",
  "DISTRIBUTION_AVAILABILITY",
  "BOOK_STATUS_PRODUCTION",
  "GENERAL_INQUIRY",
];

const label = (value = "") =>
  value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
};

const badgeStyles = {
  OPEN: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  IN_PROGRESS: "bg-amber-50 text-amber-700 ring-amber-600/20",
  RESOLVED: "bg-blue-50 text-blue-700 ring-blue-600/20",
  CLOSED: "bg-gray-100 text-gray-600 ring-gray-500/20",
  CRITICAL: "bg-red-50 text-red-700 ring-red-600/20",
  HIGH: "bg-orange-50 text-orange-700 ring-orange-600/20",
  MEDIUM: "bg-amber-50 text-amber-700 ring-amber-600/20",
  LOW: "bg-gray-100 text-gray-600 ring-gray-500/20",
};

function Badge({ value }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
        badgeStyles[value] || "bg-gray-100 text-gray-600 ring-gray-500/20"
      }`}
    >
      {label(value)}{" "}
    </span>
  );
}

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

        // Assumes the Axios baseURL already ends in /api.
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

  return (
    <div className="min-h-full bg-gray-50 p-4 sm:p-6 lg:p-8">
      {" "}
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page heading */}{" "}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {" "}
          <div>
            {" "}
            <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
              {" "}
              <Ticket size={16} /> <span>Admin / Support</span>{" "}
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
        {/* Summary */}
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
        {/* Filters */}
        <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-sm font-semibold text-gray-900">
              Search and filters
            </h2>

            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 self-start text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                <X size={15} />
                Clear filters
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="relative sm:col-span-2 lg:col-span-3">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="search"
                value={filters.search}
                onChange={(e) => updateFilter("search", e.target.value)}
                placeholder="Search ticket ID, subject, or author..."
                className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:ring-2 focus:ring-gray-100"
              />
            </div>

            <select
              value={filters.status}
              onChange={(e) => updateFilter("status", e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-gray-400"
            >
              <option value="">All statuses</option>
              {STATUSES.map((value) => (
                <option key={value} value={value}>
                  {label(value)}
                </option>
              ))}
            </select>

            <select
              value={filters.priority}
              onChange={(e) => updateFilter("priority", e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-gray-400"
            >
              <option value="">All priorities</option>
              {PRIORITIES.map((value) => (
                <option key={value} value={value}>
                  {label(value)}
                </option>
              ))}
            </select>

            <select
              value={filters.category}
              onChange={(e) => updateFilter("category", e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-gray-400"
            >
              <option value="">All categories</option>
              {CATEGORIES.map((value) => (
                <option key={value} value={value}>
                  {label(value)}
                </option>
              ))}
            </select>

            <label className="flex items-center gap-2 rounded-lg border border-gray-200 px-3">
              <CalendarDays size={16} className="shrink-0 text-gray-400" />
              <span className="shrink-0 text-xs text-gray-500">From</span>
              <input
                type="date"
                value={filters.dateFrom}
                max={filters.dateTo || undefined}
                onChange={(e) => updateFilter("dateFrom", e.target.value)}
                className="min-w-0 w-full bg-transparent py-2.5 text-sm text-gray-700 outline-none"
              />
            </label>

            <label className="flex items-center gap-2 rounded-lg border border-gray-200 px-3">
              <CalendarDays size={16} className="shrink-0 text-gray-400" />
              <span className="shrink-0 text-xs text-gray-500">To</span>
              <input
                type="date"
                value={filters.dateTo}
                min={filters.dateFrom || undefined}
                onChange={(e) => updateFilter("dateTo", e.target.value)}
                className="min-w-0 w-full bg-transparent py-2.5 text-sm text-gray-700 outline-none"
              />
            </label>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={() => fetchTickets(filters)}
              disabled={loading}
              className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800 disabled:opacity-60"
            >
              Apply filters
            </button>
          </div>
        </section>
        {/* Ticket table */}
        <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-semibold text-gray-900">All tickets</h2>
              <p className="mt-1 text-xs text-gray-500">
                Ticket information loaded from the backend
              </p>
            </div>
            <span className="text-sm text-gray-500">
              {loading ? "Loading..." : `${tickets.length} shown`}
            </span>
          </div>

          {error && (
            <div
              role="alert"
              className="m-4 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <div>
                <p className="font-medium">Could not load tickets</p>
                <p className="mt-1">{error}</p>
                <button
                  type="button"
                  onClick={() => fetchTickets(filters, true)}
                  className="mt-2 font-semibold underline"
                >
                  Try again
                </button>
              </div>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-3 font-medium">Ticket</th>
                  <th className="px-5 py-3 font-medium">Author</th>
                  <th className="px-5 py-3 font-medium">Category</th>
                  <th className="px-5 py-3 font-medium">Priority</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Book</th>
                  <th className="px-5 py-3 font-medium">Created</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-5 py-14 text-center text-gray-500"
                    >
                      Loading tickets from the server...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-5 py-10 text-center text-gray-500"
                    >
                      Ticket data could not be displayed.
                    </td>
                  </tr>
                ) : tickets.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-5 py-14 text-center">
                      <Ticket
                        size={28}
                        className="mx-auto mb-3 text-gray-300"
                      />
                      <p className="font-medium text-gray-800">
                        No tickets found
                      </p>
                      <p className="mt-1 text-sm text-gray-500">
                        Try changing your search or filters.
                      </p>
                    </td>
                  </tr>
                ) : (
                  tickets.map((ticket) => (
                    <tr
                      key={ticket.id}
                      className="transition hover:bg-gray-50/80"
                    >
                      <td className="px-5 py-4">
                        <p className="font-semibold text-gray-900">
                          {ticket.ticketId}
                        </p>
                        <p className="mt-1 max-w-xs truncate text-gray-500">
                          {ticket.subject}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-gray-800">
                          {ticket.author?.name || "Unknown author"}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {ticket.author?.authorId ||
                            ticket.author?.email ||
                            "—"}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {label(ticket.category)}
                      </td>

                      <td className="px-5 py-4">
                        <Badge value={ticket.priority} />
                      </td>

                      <td className="px-5 py-4">
                        <Badge value={ticket.status} />
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {ticket.book?.title || "—"}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                        {formatDate(ticket.createdAt)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {!loading && !error && tickets.length > 0 && (
            <div className="border-t border-gray-100 px-5 py-3 text-xs text-gray-500">
              Showing {tickets.length} of {total} matching tickets
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
