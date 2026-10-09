import {
  BookOpen,
  Check,
  ChevronRight,
  Clock3,
  Home,
  Plus,
  Ticket,
  TrendingUp,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

function Logo() {
  return (
    <div className="flex items-center gap-2.5 px-2 pb-7">
      <div className="grid h-8 w-8 place-items-center rounded-[10px_10px_10px_3px] bg-leaf">
        <span className="h-3.5 w-2.5 rounded-b-lg border-2 border-t-0 border-white rotate-[18deg]" />
      </div>
      <span className="font-display text-[19px] font-semibold tracking-[-0.4px]">
        BookLeaf
      </span>
      <span className="ml-auto rounded-full bg-leaf-soft px-2.5 py-1 text-[11px] font-bold text-leaf">
        Author
      </span>
    </div>
  );
}

function Sidebar({ open, onClose, author }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      {open && (
        <button
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/20 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col border-r border-line bg-white px-4 pb-[18px] pt-[26px] transition-transform duration-200 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-end lg:hidden">
          <button onClick={onClose} className="mb-1 rounded-md p-1 text-muted">
            <X size={18} />
          </button>
        </div>

        <Logo />

        <p className="px-3 pb-2 text-[10px] font-bold tracking-[1.1px] text-subtle">
          WORKSPACE
        </p>

        <nav className="grid gap-0.5">
          <NavItem icon={<Home size={19} />} active>
            Dashboard
          </NavItem>
          <NavItem
            icon={<BookOpen size={19} />}
            onClick={() => {
              navigate("/author/books");
            }}
          >
            My Books
          </NavItem>
          <NavItem
            icon={<Ticket size={19} />}
            onClick={() => {
              navigate("/author/tickets");
            }}
          >
            My Tickets
          </NavItem>
          <NavItem
            icon={<Plus size={19} />}
            onClick={() => {
              navigate("/author/tickets/new");
            }}
          >
            Submit Support Query
          </NavItem>
        </nav>

        <div className="mt-auto flex items-center gap-2.5 border-t border-[#ebefec] px-2 pt-[15px]">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-[#dcebe1] text-[11px] font-bold text-leaf-dark">
            AM
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <strong className="text-xs">{author.name}</strong>
            <small className="mt-0.5 text-[10px] text-muted">
              Author {author.authorId}
            </small>
          </div>
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="rounded-md px-2 py-1 text-xs font-bold text-muted hover:bg-[#f1f3f1]"
            >
              •••
            </button>

            {menuOpen && (
              <div className="absolute right-0 bottom-9 z-50 w-32 rounded-lg border border-line bg-white p-1 shadow-lg">
                <button
                  type="button"
                  onClick={() => {
                    localStorage.removeItem("token");
                    navigate("/", { replace: true });
                  }}
                  className="w-full rounded-md px-3 py-2 text-left text-xs font-semibold text-red-600 hover:bg-red-50"
                >
                  Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}

function NavItem({ icon, children, active, count, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-left ${
        active
          ? "bg-leaf-soft font-semibold text-leaf-dark"
          : "text-[#5c6761] hover:bg-[#f6f8f6]"
      }`}
    >
      {icon}
      <span className="flex-1">{children}</span>
      {count && (
        <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-bold">
          {count}
        </span>
      )}
    </button>
  );
}

function MetricCard({ title, value, note, icon, warm, positive }) {
  return (
    <div className="rounded-[10px] border border-line bg-white p-[18px] shadow-[0_1px_2px_rgba(18,33,24,.04),0_8px_24px_rgba(18,33,24,.035)]">
      <div className="flex items-center justify-between text-xs font-semibold text-muted">
        <span>{title}</span>
        <span
          className={`grid h-[31px] w-[31px] place-items-center rounded-[7px] ${
            warm ? "bg-amber-soft text-amber" : "bg-[#f0f4f1] text-leaf"
          }`}
        >
          {icon}
        </span>
      </div>
      <strong className="mt-2 block font-display text-2xl tracking-[-.5px]">
        {value}
      </strong>
      <small
        className={
          positive ? "text-[11px] text-leaf" : "text-[11px] text-muted"
        }
      >
        {note}
      </small>
    </div>
  );
}

function BooksPanel({ books }) {
  const navigate = useNavigate();
  return (
    <section className="rounded-[10px] border border-line bg-white shadow-[0_1px_2px_rgba(18,33,24,.04),0_8px_24px_rgba(18,33,24,.035)]">
      <PanelHeader
        onClick={() => navigate("/author/books")}
        title="Your books"
        subtitle="Publishing progress and performance"
        action="View all →"
      />

      <div className="border-t border-[#ebefec]">
        {books.map((book) => (
          <button
            key={book.id}
            className="flex w-full items-center gap-3 border-b border-[#ebefec] px-3 py-3 text-left last:border-0 hover:bg-[#fafcfb] sm:px-5"
          >
            <div className="grid h-[52px] w-10 shrink-0 place-items-center rounded-[3px_6px_6px_3px] bg-leaf text-[10px] font-semibold tracking-wider text-white shadow-sm">
              {book.title
                .split(" ")
                .map((word) => word[0])
                .join("")
                .slice(0, 3)
                .toUpperCase()}
            </div>

            <div className="min-w-0 flex-1">
              <strong className="block text-[13px]">{book.title}</strong>

              <small className="my-1.5 block truncate text-[10px] text-muted">
                {book.genre}
                {book.publicationDate &&
                  ` · Published ${new Date(
                    book.publicationDate,
                  ).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}`}
              </small>

              <div className="flex items-center gap-2.5">
                <span
                  className={`rounded-full px-2 py-1 text-[10px] font-bold ${
                    book.status === "Published & Live"
                      ? "bg-leaf-soft text-leaf"
                      : "bg-[#f5f5f5] text-muted"
                  }`}
                >
                  {book.status}
                </span>

                <em className="hidden text-[10px] not-italic text-muted sm:block">
                  {book.totalCopiesSold.toLocaleString("en-IN")} copies sold
                </em>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

function PanelHeader({ title, subtitle, action, onClick }) {
  return (
    <div className="flex items-center justify-between px-5 py-[18px]">
      <div>
        <h2 className="font-display text-sm font-medium">{title}</h2>
        <p className="mt-1 text-[11px] text-muted">{subtitle}</p>
      </div>
      {action && (
        <button onClick={onClick} className="text-[11px] font-bold text-leaf">
          {action}
        </button>
      )}
    </div>
  );
}

function Legend({ color, label, value }) {
  return (
    <div className="flex items-center gap-2 text-[11px] text-muted">
      <span className={`h-2 w-2 rounded-[2px] ${color}`} />
      {label}
      <strong className="ml-auto text-ink">{value}</strong>
    </div>
  );
}

function TicketsPanel({ tickets }) {
  const navigate = useNavigate();

  return (
    <section className="overflow-hidden rounded-[10px] border border-line bg-white shadow-[0_1px_2px_rgba(18,33,24,.04),0_8px_24px_rgba(18,33,24,.035)]">
      <PanelHeader
        title="Recent support tickets"
        subtitle="Updates from the BookLeaf team"
      />

      {tickets.length > 0 ? (
        tickets.slice(0, 3).map((ticket) => (
          <button
            key={ticket.id}
            onClick={() => navigate(`/author/tickets/${ticket.ticketId}`)}
            className="flex w-full items-center gap-3 border-t border-[#ebefec] px-3 py-3 text-left hover:bg-[#fafcfb] sm:px-5"
          >
            <span className="grid h-[31px] w-[31px] shrink-0 place-items-center rounded-lg bg-canvas text-muted">
              <Ticket size={15} />
            </span>

            <span className="flex min-w-0 flex-1 flex-col">
              <strong className="truncate text-xs">{ticket.subject}</strong>

              <small className="mt-1 text-[10px] text-muted">
                {ticket.ticketId}
                {" · "}
                {ticket.book ? ticket.book.title : "General / Account Level"}
              </small>
            </span>

            <span
              className={`hidden rounded-full px-2.5 py-1 text-[10px] font-bold sm:block ${
                ticket.status === "OPEN"
                  ? "bg-blue-soft text-blue"
                  : ticket.status === "IN_PROGRESS"
                    ? "bg-[#f1edfa] text-[#6b568a]"
                    : ticket.status === "RESOLVED"
                      ? "bg-leaf-soft text-leaf"
                      : "bg-[#f1f1f1] text-muted"
              }`}
            >
              {ticket.status === "IN_PROGRESS"
                ? "In Progress"
                : ticket.status.charAt(0) +
                  ticket.status.slice(1).toLowerCase()}
            </span>

            <ChevronRight size={17} />
          </button>
        ))
      ) : (
        <div className="border-t border-[#ebefec] px-5 py-10 text-center">
          <Ticket size={20} className="mx-auto text-muted" />

          <p className="mt-2 text-xs font-semibold">No support tickets yet</p>

          <p className="mt-1 text-[10px] text-muted">
            Your support requests will appear here.
          </p>
        </div>
      )}
    </section>
  );
}

export default function AuthorDashboard() {
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tickets, setTickets] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const dashboardResponse = await api.get("/author/dashboard");
        const ticketsResponse = await api.get("/author/tickets");
        console.log("author repsonse :", dashboardResponse.data);
        console.log("author tickets repsonse :", ticketsResponse.data);

        setDashboard(dashboardResponse.data);
        setTickets(ticketsResponse.data.tickets);
      } catch (error) {
        console.error("DASHBOARD ERROR:", error);

        setError(error.response?.data?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  useEffect(() => {}, []);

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
