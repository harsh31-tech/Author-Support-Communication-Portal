import Logo from "../Logo";
import NavItem from "./NavItem";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X, Home, BookOpen, Ticket, Plus } from "lucide-react";

const Sidebar = ({ open, onClose, author }) => {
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

        <Logo page={"Author"} />

        <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[1.1px] text-[#8b958f]">
          Workspace
        </div>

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
};

export default Sidebar;
