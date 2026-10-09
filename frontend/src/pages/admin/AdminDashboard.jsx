
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  Clock3,
  LayoutDashboard,
  MoreHorizontal,
  Ticket,
  UsersRound,
} from "lucide-react";

import api from "../../api/axios";

const nav = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/admin/dashboard",
  },
  {
    label: "Ticket Queue",
    icon: Ticket,
    path: "/admin/tickets",
  },
];

const categoryLabels = {
  ROYALTY_PAYMENTS: "Royalty & Payments",
  ISBN_METADATA: "ISBN & Metadata Issues",
  PRINTING_QUALITY: "Printing & Quality",
  DISTRIBUTION_AVAILABILITY: "Distribution & Availability",
  BOOK_STATUS_PRODUCTION: "Book Status & Production Updates",
  GENERAL_INQUIRY: "General Inquiry",
};

const priorityOrder = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];

const priorityTones = {
  CRITICAL: "critical",
  HIGH: "high",
  MEDIUM: "medium",
  LOW: "low",
};

const categoryColors = [
  "bg-[#2d6a4f]",
  "bg-[#7c9789]",
  "bg-[#8e78ac]",
  "bg-[#c79b54]",
  "bg-[#a8b0ab]",
  "bg-[#527a9b]",
];

function formatLabel(value = "") {
  return value
    .toLowerCase()
    .replaceAll("_", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function formatAge(date) {
  const elapsed = Math.max(0, Date.now() - new Date(date).getTime());

  if (Number.isNaN(elapsed)) {
    return "Unknown";
  }

  const hours = Math.floor(elapsed / 3600000);
  const days = Math.floor(hours / 24);

  if (days > 0) {
    return `${days}d ${hours % 24}h`;
  }

  if (hours > 0) {
    return `${hours}h ${Math.floor(
      (elapsed % 3600000) / 60000
    )}m`;
  }

  return `${Math.floor(elapsed / 60000)}m`;
}

function Badge({ children, tone = "neutral" }) {
  const tones = {
    neutral: "bg-[#eff2f0] text-[#5f6964]",
    high: "bg-[#fff6df] text-[#9a640c]",
    critical: "bg-[#fff0ee] text-[#ad3636]",
    medium: "bg-[#f1edfa] text-[#6b568a]",
    low: "bg-[#edf1ef] text-[#64716b]",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold leading-none ${
        tones[tone] || tones.neutral
      }`}
    >
      {children}
    </span>
  );
}

function IconBox({ children, tone = "leaf" }) {
  const styles = {
    leaf: "bg-[#f0f4f1] text-[#2d6a4f]",
    warm: "bg-[#fff6df] text-[#9a640c]",
    danger: "bg-[#fff0ee] text-[#ad3636]",
  };

  return (
    <span
      className={`grid h-[31px] w-[31px] place-items-center rounded-[7px] ${styles[tone]}`}
    >
      {children}
    </span>
  );
}

function Metric({ label, value, detail, icon, tone = "leaf" }) {
  return (
    <div className="min-w-0 rounded-[10px] border border-[#dfe5e1] bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#66716b]">
        <span>{label}</span>
        <IconBox tone={tone}>{icon}</IconBox>
      </div>

      <strong className="mt-2 block text-2xl tracking-tight">
        {value ?? 0}
      </strong>

      <small className="text-[11px] text-[#66716b]">{detail}</small>
    </div>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-2.5 text-[19px] tracking-tight">
      <span className="grid h-[29px] w-[29px] rotate-[-4deg] place-items-center rounded-[9px_9px_9px_3px] bg-[#2d6a4f]">
        <span className="block h-[14px] w-[10px] rotate-[18deg] rounded-[0_0_8px_8px] border-2 border-t-0 border-white" />
      </span>

      <span className="font-bold">BookLeaf</span>
    </div>
  );
}

function Sidebar({ onNavigate, activePath }) {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-[248px] flex-col border-r border-[#dfe5e1] bg-white px-4 pb-[18px] pt-[26px]">
      <div className="flex items-center justify-between px-2 pb-[27px]">
        <Logo />

        <span className="rounded-full bg-[#26342d] px-2 py-1 text-[11px] font-bold leading-none text-white">
          Admin
        </span>
      </div>

      <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[1.1px] text-[#8b958f]">
        Workspace
      </div>

      <nav>
        {nav.map(({ label, icon: Icon, path }) => {
          const active = activePath === path;

          return (
            <button
              key={path}
              onClick={() => onNavigate(path)}
              className={`my-0.5 flex w-full items-center gap-3 rounded-lg border-0 px-3 py-2.5 text-left transition ${
                active
                  ? "bg-[#eaf4ee] font-semibold text-[#22543d]"
                  : "text-[#5c6761] hover:bg-[#f6f8f6] hover:text-[#18211c]"
              }`}
            >
              <Icon size={19} strokeWidth={1.7} />
              <span className="flex-1">{label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto flex items-center gap-2 border-t border-[#ebefec] px-[7px] pt-[15px]">
        <span className="grid h-[35px] w-[35px] flex-none place-items-center rounded-full bg-[#dcebe1] text-[11px] font-bold text-[#22543d]">
          AD
        </span>

        <span className="flex min-w-0 flex-1 flex-col">
          <strong className="truncate text-xs">Admin</strong>
          <small className="mt-0.5 text-[10px] text-[#66716b]">
            Support Admin
          </small>
        </span>

        <MoreHorizontal size={17} className="text-[#66716b]" />
      </div>
    </aside>
  );
}

function PriorityBreakdown({ breakdown = [], totalTickets = 0 }) {
  const counts = Object.fromEntries(
    breakdown.map((item) => [item.priority, item._count._all])
  );

  return (
    <section className="rounded-[10px] border border-[#dfe5e1] bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold">Priority breakdown</h2>

      <p className="mt-1 text-[11px] text-[#66716b]">
        All tickets by priority
      </p>

      <div className="mt-5 space-y-5">
        {priorityOrder.map((priority) => {
          const count = counts[priority] || 0;

          const pct =
            totalTickets > 0
              ? Math.round((count / totalTickets) * 100)
              : 0;

          return (
            <div key={priority}>
              <div className="mb-2 flex items-center justify-between">
                <Badge tone={priorityTones[priority]}>
                  {formatLabel(priority)}
                </Badge>

                <strong className="text-xs">{count}</strong>
              </div>

              <div className="h-[5px] overflow-hidden rounded-full bg-[#edf0ee]">
                <div
                  className={`h-full rounded-full ${
                    priority === "CRITICAL"
                      ? "bg-[#ad3636]"
                      : priority === "HIGH"
                        ? "bg-[#d69a32]"
                        : priority === "MEDIUM"
                          ? "bg-[#9eaaa3]"
                          : "bg-[#a9b7af]"
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>

              <p className="mt-2 text-[9px] text-[#8b958f]">
                {pct}% of all tickets
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function UrgentTickets({ tickets = [], onOpenQueue }) {
  return (
    <section className="overflow-hidden rounded-[10px] border border-[#dfe5e1] bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 px-5 pb-[15px] pt-[18px]">
        <div>
          <h2 className="text-sm font-semibold">Urgent tickets</h2>

          <p className="mt-1 text-[11px] text-[#66716b]">
            Oldest unresolved high-priority tickets
          </p>
        </div>

        <button
          onClick={onOpenQueue}
          className="flex flex-none items-center gap-1 border-0 bg-transparent text-[11px] font-bold text-[#2d6a4f]"
        >
          View queue <ArrowRight size={14} />
        </button>
      </div>

      <div className="border-t border-[#ebefec]">
        {tickets.length === 0 ? (
          <div className="px-5 py-10 text-center">
            <Check className="mx-auto mb-2 text-[#2d6a4f]" size={24} />

            <p className="text-sm font-semibold">No urgent tickets</p>

            <p className="mt-1 text-xs text-[#66716b]">
              No unresolved critical or high-priority tickets were found.
            </p>
          </div>
        ) : (
          tickets.map((ticket) => (
            <button
              key={ticket.id}
              onClick={onOpenQueue}
              className="group flex w-full items-center gap-3 border-0 border-b border-[#ebefec] bg-white px-5 py-4 text-left last:border-0 hover:bg-[#fafcfb]"
            >
              <span
                className={`-ml-5 h-[58px] w-[3px] self-stretch ${
                  ticket.priority === "CRITICAL"
                    ? "bg-[#ad3636]"
                    : "bg-[#d69a32]"
                }`}
              />

              <span className="min-w-0 flex-1">
                <small className="text-[9px] text-[#2d6a4f]">
                  {ticket.ticketId} · {ticket.author?.name || "Unknown author"}
                </small>

                <strong className="mt-1 block text-[13px]">
                  {ticket.subject}
                </strong>

                <span className="mt-1 block text-[10px] text-[#66716b]">
                  {ticket.book?.title || "No book linked"}
                </span>
              </span>

              <Badge
                tone={
                  ticket.priority === "CRITICAL" ? "critical" : "high"
                }
              >
                {formatLabel(ticket.priority)}
              </Badge>

              <span className="hidden min-w-[60px] text-right text-[10px] text-[#66716b] sm:block">
                <b className="block text-[#18211c]">
                  {formatAge(ticket.createdAt)}
                </b>
                Waiting
              </span>

              <ArrowRight
                size={17}
                className="text-[#18211c] transition-transform group-hover:translate-x-0.5"
              />
            </button>
          ))
        )}
      </div>
    </section>
  );
}

function Categories({ breakdown = [], totalTickets = 0 }) {
  const counts = Object.fromEntries(
    breakdown.map((item) => [item.category, item._count._all])
  );

  return (
    <section className="rounded-[10px] border border-[#dfe5e1] bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold">Categories</h2>

      <p className="mt-1 text-[11px] text-[#66716b]">
        Ticket distribution by category
      </p>

      <div className="mt-5">
        {Object.entries(categoryLabels).map(([key, label], index) => (
          <div
            key={key}
            className="flex items-center justify-between gap-3 border-t border-[#ebefec] py-3 text-[11px] last:border-b"
          >
            <span className="flex min-w-0 items-center gap-2.5 text-[#66716b]">
              <i
                className={`h-2.5 w-2.5 flex-none rounded-sm ${categoryColors[index]}`}
              />

              <span>{label}</span>
            </span>

            <strong className="flex-none">{counts[key] || 0}</strong>
          </div>
        ))}

        <p className="mt-3 text-[10px] text-[#8b958f]">
          {totalTickets} total tickets
        </p>
      </div>
    </section>
  );
}

function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  async function fetchDashboard() {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/admin/dashboard");

      setDashboard(response.data);
    } catch (err) {
      console.error("ADMIN DASHBOARD ERROR:", err);

      setError(
        err.response?.data?.message ||
          "Failed to load admin dashboard."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDashboard();
  }, []);

  const goTo = (path) => {
    navigate(path);
  };

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f6f8f6] text-sm text-[#66716b]">
        Loading admin dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f6f8f6] p-6">
        <div className="max-w-md rounded-xl border border-[#dfe5e1] bg-white p-6 text-center">
          <AlertTriangle
            className="mx-auto mb-3 text-[#ad3636]"
            size={28}
          />

          <h1 className="text-lg font-semibold">
            Unable to load dashboard
          </h1>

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
      <Sidebar onNavigate={goTo} activePath={location.pathname} />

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
                onClick={() => goTo("/admin/tickets")}
                className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded-[7px] border border-[#2d6a4f] bg-[#2d6a4f] px-3.5 text-[13px] font-semibold text-white hover:bg-[#22543d]"
              >
                <Ticket size={15} />
                Open ticket queue
              </button>
            </div>

            <div className="mb-[18px] grid grid-cols-4 gap-3">
              <Metric
                label="Total tickets"
                value={stats.totalTickets}
                detail="All support tickets"
                icon={<Ticket size={16} />}
              />

              <Metric
                label="Open"
                value={stats.openTickets}
                detail="Awaiting action"
                tone="warm"
                icon={<AlertTriangle size={16} />}
              />

              <Metric
                label="In progress"
                value={stats.inProgressTickets}
                detail="Being handled"
                icon={<Clock3 size={16} />}
              />

              <Metric
                label="Resolved"
                value={stats.resolvedTickets}
                detail="Resolved tickets"
                icon={<Check size={16} />}
              />

              <Metric
                label="High & critical"
                value={stats.highPriorityTickets}
                detail="Active high-priority tickets"
                tone="danger"
                icon={<AlertTriangle size={16} />}
              />

              <Metric
                label="Authors"
                value={stats.totalAuthors}
                detail="Registered author profiles"
                icon={<UsersRound size={16} />}
              />

              <Metric
                label="Books"
                value={stats.totalBooks}
                detail="Books in the database"
                icon={<BookOpen size={16} />}
              />
            </div>

            <div className="grid grid-cols-[2fr_1fr] items-start gap-[18px]">
              <UrgentTickets
                tickets={dashboard?.urgentTickets || []}
                onOpenQueue={() => goTo("/admin/tickets")}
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

export default AdminDashboard;