

const Logo = ({page}) => {
  return (
    <div className="flex items-center gap-2.5 text-[19px] tracking-tight">
      <span className="grid h-[29px] w-[29px] rotate-[-4deg] place-items-center rounded-[9px_9px_9px_3px] bg-[#2d6a4f]">
        <span className="block h-[14px] w-[10px] rotate-[18deg] rounded-[0_0_8px_8px] border-2 border-t-0 border-white" />
      </span>

      <span className="font-bold">BookLeaf</span>
      <span className="ml-auto rounded-full bg-leaf-soft px-2.5 py-1 text-[11px] font-bold text-leaf">
        {page}
      </span>
    </div>
  );
};

export default Logo;
