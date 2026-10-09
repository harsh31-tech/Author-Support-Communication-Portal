import { useNavigate, useLocation } from "react-router-dom";
import { LayoutDashboard, MoreHorizontal, Ticket } from "lucide-react";
import Logo from "../Logo";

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

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-[248px] flex-col border-r border-[#dfe5e1] bg-white px-4 pb-[18px] pt-[26px]">
      {" "}
      <div className="flex items-center justify-between px-2 pb-[27px]">
        {" "}
        <Logo page={"Admin"} />{" "}
        <span className="rounded-full bg-[#26342d] px-2 py-1 text-[11px] font-bold leading-none text-white">
          Admin{" "}
        </span>{" "}
      </div>
      ```
      <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[1.1px] text-[#8b958f]">
        Workspace
      </div>
      <nav>
        {nav.map(({ label, icon: Icon, path }) => {
          const active = location.pathname === path;

          return (
            <button
              key={path}
              onClick={() => navigate(path)}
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
