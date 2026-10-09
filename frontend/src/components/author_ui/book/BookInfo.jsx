

const BookInfo =({ label, value })=> {
  return (
    <div>
      <p className="text-[9px] font-bold uppercase tracking-[.7px] text-subtle">
        {label}
      </p>

      <p className="mt-1 truncate text-[11px] font-semibold">
        {value}
      </p>
    </div>
  );
}

export default BookInfo
