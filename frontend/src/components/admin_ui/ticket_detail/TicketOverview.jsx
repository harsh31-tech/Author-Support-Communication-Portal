import {
  ArrowLeft,
  BookOpen,
  Clock3,
  Ticket as TicketIcon,
} from "lucide-react";

const statusStyles = {
  OPEN: "bg-blue-100 text-blue-700",
  IN_PROGRESS: "bg-amber-100 text-amber-700",
  RESOLVED: "bg-green-100 text-green-700",
  CLOSED: "bg-gray-100 text-gray-700",
};

const priorityStyles = {
  LOW: "bg-gray-100 text-gray-700",
  MEDIUM: "bg-blue-100 text-blue-700",
  HIGH: "bg-orange-100 text-orange-700",
  URGENT: "bg-red-100 text-red-700",
};

export default function TicketOverview({ ticket, onBack }) {
  return (
    <>
      <button
        onClick={onBack}
        className="mb-5 flex items-center gap-2 text-sm text-gray-600 hover:text-black"
      >
        <ArrowLeft size={16} />
        Back to tickets
      </button>

      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1 text-sm text-gray-500">
            <TicketIcon size={15} />#{ticket.ticketId}
          </span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              statusStyles[ticket.status] || statusStyles.OPEN
            }`}
          >
            {ticket.status?.replaceAll("_", " ")}
          </span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              priorityStyles[ticket.priority] || priorityStyles.MEDIUM
            }`}
          >
            {ticket.priority}
          </span>
        </div>

        <h1 className="text-xl font-semibold text-gray-900">
          {ticket.subject}
        </h1>

        <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-gray-600">
          {ticket.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 border-t border-gray-100 pt-4 text-sm text-gray-500">
          <span className="flex items-center gap-2">
            <Clock3 size={15} />
            {ticket.createdAt
              ? new Date(ticket.createdAt).toLocaleString()
              : "Date unavailable"}
          </span>

          <span>
            Author:{" "}
            <span className="font-medium text-gray-800">
              {ticket.author?.name || ticket.authorName || "Unknown"}
            </span>
          </span>

          <span className="flex items-center gap-2">
            <BookOpen size={15} />
            {ticket.book?.title || ticket.bookTitle || "No book specified"}
          </span>
        </div>
      </div>
    </>
  );
}
