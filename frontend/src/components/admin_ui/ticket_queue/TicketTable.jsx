import { AlertCircle, Ticket } from "lucide-react";
import { useNavigate } from "react-router-dom";
import TicketBadge, { label } from "./TicketBadge";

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

export default function TicketTable({
  tickets,
  total,
  loading,
  error,
  onRetry,
}) {
  const navigate = useNavigate();

  return (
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
              onClick={onRetry}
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
                  <Ticket size={28} className="mx-auto mb-3 text-gray-300" />
                  <p className="font-medium text-gray-800">No tickets found</p>
                  <p className="mt-1 text-sm text-gray-500">
                    Try changing your search or filters.
                  </p>
                </td>
              </tr>
            ) : (
              tickets.map((ticket) => (
                <tr
                  key={ticket.id}
                  onClick={() =>
                    navigate(
                      `/admin/tickets/${encodeURIComponent(ticket.ticketId)}`,
                    )
                  }
                  className="cursor-pointer transition hover:bg-gray-50/80"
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
                      {ticket.author?.authorId || ticket.author?.email || "—"}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {label(ticket.category)}
                  </td>

                  <td className="px-5 py-4">
                    <TicketBadge value={ticket.priority} />
                  </td>

                  <td className="px-5 py-4">
                    <TicketBadge value={ticket.status} />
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
  );
}
