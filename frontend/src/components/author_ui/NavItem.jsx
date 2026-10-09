

const NavItem=({ icon, children, active, count, onClick })=> {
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

export default NavItem
