import {
  Activity,
  ArrowRight,
  Bell,
  BookOpen,
  Check,
  ChevronRight,
  CircleHelp,
  Clock3,
  FileText,
  Home,
  Menu,
  Plus,
  Search,
  Ticket,
  TrendingUp,
  X,
} from "lucide-react";
import { useState } from "react";

const books = [
  {
    initials: "TQH",
    color: "bg-[#334a40]",
    title: "The Quiet Horizon",
    meta: "Literary Fiction · Published 18 Mar 2024",
    status: "Published & Live",
    statusClass: "bg-leaf-soft text-leaf",
    detail: "1,284 copies sold",
  },
  {
    initials: "ML",
    color: "bg-[#836652]",
    title: "Monsoon Letters",
    meta: "Poetry · Published 02 Jun 2024",
    status: "Published & Live",
    statusClass: "bg-leaf-soft text-leaf",
    detail: "647 copies sold",
  },
  {
    initials: "AM",
    color: "bg-[#4e6770]",
    title: "A Map of Small Things",
    meta: "Essays · Expected Oct 2024",
    status: "Proofreading",
    statusClass: "bg-[#f1edfa] text-[#6b568a]",
    detail: "Stage 5 of 9",
  },
];

const tickets = [
  ["Royalty statement for Q2", "BL-2841 · Updated 18 min ago", "In Progress", "progress"],
  ["Book unavailable on Amazon", "BL-2837 · Updated 2 hours ago", "Open", "open"],
  ["Color mismatch on cover proof", "BL-2829 · Updated Yesterday", "In Progress", "progress"],
];

const activities = [
  ["Royalty statement generated", "Q2 2025 · Today, 9:30 AM"],
  ["Support response received", "Ticket BL-2841 · 18 min ago"],
  ["Proofreading stage started", "A Map of Small Things · 16 Aug"],
];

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

function Sidebar({ open, onClose }) {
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
          <NavItem icon={<BookOpen size={19} />}>My Books</NavItem>
          <NavItem icon={<Ticket size={19} />} count="2">
            My Tickets
          </NavItem>
          <NavItem icon={<Plus size={19} />}>Submit Support Query</NavItem>
        </nav>

        <div className="mt-auto rounded-[10px] border border-[#e1e9e3] bg-[#f3f7f4] p-[15px]">
          <div className="mb-2.5 grid h-[30px] w-[30px] place-items-center rounded-lg bg-white text-leaf">
            <CircleHelp size={17} />
          </div>
          <strong className="text-[13px]">Need help?</strong>
          <p className="my-1.5 text-[11px] leading-[1.5] text-muted">
            Our support team typically replies within 1 business day.
          </p>
          <button className="text-[11px] font-bold text-leaf">
            View help centre →
          </button>
        </div>

        <div className="mt-4 flex items-center gap-2.5 border-t border-[#ebefec] px-2 pt-[15px]">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-[#dcebe1] text-[11px] font-bold text-leaf-dark">
            AM
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <strong className="text-xs">Aarav Mehta</strong>
            <small className="mt-0.5 text-[10px] text-muted">
              Author ID BL-1048
            </small>
          </div>
          <span className="text-xs font-bold">•••</span>
        </div>
      </aside>
    </>
  );
}

function NavItem({ icon, children, active, count }) {
  return (
    <button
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

function Topbar({ onMenu }) {
  return (
    <header className="sticky top-0 z-30 flex h-[68px] items-center border-b border-line bg-white/95 px-4 backdrop-blur lg:px-[34px]">
      <button
        onClick={onMenu}
        className="mr-3 rounded-lg p-2 text-muted lg:hidden"
        aria-label="Open navigation"
      >
        <Menu size={20} />
      </button>

      <div className="flex w-full max-w-[360px] items-center gap-2 text-muted">
        <Search size={19} />
        <input
          className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted"
          placeholder="Search books or tickets"
        />
        <kbd className="hidden rounded border border-line bg-canvas px-1.5 py-1 text-[10px] text-subtle sm:block">
          ⌘ K
        </kbd>
      </div>

      <div className="ml-auto flex items-center gap-[18px]">
        <div className="hidden items-center gap-2 text-[11px] text-muted sm:flex">
          <span className="h-2 w-2 rounded-full bg-[#3fa269] shadow-[0_0_0_4px_#e5f5eb]" />
          All systems operational
        </div>
        <button className="relative grid h-9 w-9 place-items-center rounded-lg border border-line bg-white">
          <Bell size={17} />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#ad3636] ring-2 ring-white" />
        </button>
      </div>
    </header>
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
      <small className={positive ? "text-[11px] text-leaf" : "text-[11px] text-muted"}>
        {note}
      </small>
    </div>
  );
}

function BooksPanel() {
  return (
    <section className="rounded-[10px] border border-line bg-white shadow-[0_1px_2px_rgba(18,33,24,.04),0_8px_24px_rgba(18,33,24,.035)]">
      <PanelHeader
        title="Your books"
        subtitle="Publishing progress and performance"
        action="View all →"
      />

      <div className="border-t border-[#ebefec]">
        {books.map((book) => (
          <button
            key={book.title}
            className="flex w-full items-center gap-3 border-b border-[#ebefec] px-3 py-3 text-left last:border-0 hover:bg-[#fafcfb] sm:px-5"
          >
            <div
              className={`grid h-[52px] w-10 shrink-0 place-items-center rounded-[3px_6px_6px_3px] text-[10px] font-semibold tracking-wider text-white shadow-sm ${book.color}`}
            >
              {book.initials}
            </div>

            <div className="min-w-0 flex-1">
              <strong className="block text-[13px]">{book.title}</strong>
              <small className="my-1.5 block truncate text-[10px] text-muted">
                {book.meta}
              </small>
              <div className="flex items-center gap-2.5">
                <span
                  className={`rounded-full px-2 py-1 text-[10px] font-bold ${book.statusClass}`}
                >
                  {book.status}
                </span>
                <em className="hidden text-[10px] not-italic text-muted sm:block">
                  {book.detail}
                </em>
              </div>
            </div>

            <ChevronRight size={18} className="shrink-0" />
          </button>
        ))}
      </div>
    </section>
  );
}

function PanelHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-center justify-between px-5 py-[18px]">
      <div>
        <h2 className="font-display text-sm font-medium">{title}</h2>
        <p className="mt-1 text-[11px] text-muted">{subtitle}</p>
      </div>
      {action && (
        <button className="text-[11px] font-bold text-leaf">{action}</button>
      )}
    </div>
  );
}

function TicketStatus() {
  return (
    <section className="overflow-hidden rounded-[10px] border border-line bg-white shadow-[0_1px_2px_rgba(18,33,24,.04),0_8px_24px_rgba(18,33,24,.035)]">
      <PanelHeader title="Ticket status" subtitle="Your active support requests" />

      <div className="flex min-h-[183px] items-center justify-center gap-7 border-t border-[#ebefec] px-4">
        <div
          className="relative grid h-[98px] w-[98px] shrink-0 place-items-center rounded-full"
          style={{
            background:
              "conic-gradient(#2d6a4f 0 33%, #796399 33% 66%, #75a98a 66% 100%)",
          }}
        >
          <div className="absolute inset-[10px] grid place-content-center rounded-full bg-white text-center">
            <strong className="font-display text-[22px]">3</strong>
            <span className="text-[9px] text-muted">total</span>
          </div>
        </div>

        <div className="flex min-w-[110px] flex-col gap-3">
          <Legend color="bg-leaf" label="Open" value="1" />
          <Legend color="bg-[#796399]" label="In progress" value="1" />
          <Legend color="bg-[#75a98a]" label="Resolved" value="1" />
        </div>
      </div>

      <button className="w-full border-t border-[#ebefec] bg-white p-3 text-[11px] font-bold text-leaf hover:bg-[#fafcfb]">
        Manage support tickets →
      </button>
    </section>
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

function TicketsPanel() {
  return (
    <section className="overflow-hidden rounded-[10px] border border-line bg-white shadow-[0_1px_2px_rgba(18,33,24,.04),0_8px_24px_rgba(18,33,24,.035)]">
      <PanelHeader title="Recent support tickets" subtitle="Updates from the BookLeaf team" />

      {tickets.map(([title, meta, status, type]) => (
        <button
          key={title}
          className="flex w-full items-center gap-3 border-t border-[#ebefec] px-3 py-3 text-left hover:bg-[#fafcfb] sm:px-5"
        >
          <span className="grid h-[31px] w-[31px] shrink-0 place-items-center rounded-lg bg-canvas text-muted">
            <Ticket size={15} />
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <strong className="text-xs">{title}</strong>
            <small className="mt-1 text-[10px] text-muted">{meta}</small>
          </span>
          <span
            className={`hidden rounded-full px-2.5 py-1 text-[10px] font-bold sm:block ${
              type === "open"
                ? "bg-blue-soft text-blue"
                : "bg-[#f1edfa] text-[#6b568a]"
            }`}
          >
            {status}
          </span>
          <ChevronRight size={17} />
        </button>
      ))}
    </section>
  );
}

function ActivityPanel() {
  return (
    <section className="overflow-hidden rounded-[10px] border border-line bg-white shadow-[0_1px_2px_rgba(18,33,24,.04),0_8px_24px_rgba(18,33,24,.035)]">
      <PanelHeader title="Recent activity" subtitle="Across your account" />

      <div className="border-t border-[#ebefec] px-5 py-2">
        {activities.map(([title, meta]) => (
          <div key={title} className="flex gap-3 py-2.5">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full border-2 border-leaf" />
            <div>
              <strong className="block text-[11px]">{title}</strong>
              <small className="mt-1 block text-[9px] text-muted">{meta}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Author() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-canvas">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:ml-[248px]">
        <Topbar onMenu={() => setSidebarOpen(true)} />

        <main className="mx-auto max-w-[1480px] px-4 pb-16 pt-7 sm:px-6 lg:px-9">
          <section className="mb-7 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 text-[10px] font-bold tracking-[1.3px] text-leaf">
                MONDAY, 19 AUGUST
              </div>
              <h1 className="font-display text-[25px] font-medium tracking-[-.7px] sm:text-[27px]">
                Good morning, Aarav
              </h1>
              <p className="mt-1.5 text-sm text-muted">
                Here’s the latest across your books and support requests.
              </p>
            </div>

            <button className="flex w-full items-center justify-center rounded-[7px] border border-leaf bg-leaf px-3.5 py-2.5 text-[13px] font-semibold text-white shadow-sm hover:bg-leaf-dark sm:w-auto">
              <Plus size={17} className="mr-1.5" />
              Submit support query
            </button>
          </section>

          <section className="mb-[18px] grid grid-cols-2 gap-3 xl:grid-cols-4">
            <MetricCard
              title="Published books"
              value="2"
              note="1 in production"
              icon={<BookOpen size={17} />}
            />
            <MetricCard
              title="Copies sold"
              value="1,931"
              note="↑ 12.4% this quarter"
              positive
              icon={<TrendingUp size={17} />}
            />
            <MetricCard
              title="Total royalty"
              value="₹70,585"
              note="₹58,000 paid to date"
              icon={<Check size={17} />}
            />
            <MetricCard
              title="Royalty pending"
              value="₹12,585"
              note="Next cycle: 30 Sep"
              warm
              icon={<Clock3 size={17} />}
            />
          </section>

          <section className="grid gap-[18px] xl:grid-cols-[2fr_1fr]">
            <BooksPanel />
            <TicketStatus />
          </section>

          <section className="mt-[18px] grid gap-[18px] xl:grid-cols-[2fr_1fr]">
            <TicketsPanel />
            <ActivityPanel />
          </section>
        </main>
      </div>
    </div>
  );
}
