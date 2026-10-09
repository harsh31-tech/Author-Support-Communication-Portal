import BookInfo from "./BookInfo";
import RoyaltyInfo from "./RoyaltyInfo";
import {
  ShoppingBag} from "lucide-react"
const  BookCard =({ book }) =>{
  const isPublished = book.status === "Published & Live";

  return (
    <div className="rounded-[10px] border border-line bg-white p-5 shadow-[0_1px_2px_rgba(18,33,24,.04),0_8px_24px_rgba(18,33,24,.035)]">
      <div className="flex gap-4">
        {/* Book Cover */}
        <div className="grid h-[110px] w-[76px] shrink-0 place-items-center rounded-[3px_7px_7px_3px] bg-leaf text-center text-[11px] font-semibold tracking-wider text-white shadow-sm">
          {book.title
            .split(" ")
            .map((word) => word[0])
            .join("")
            .slice(0, 3)
            .toUpperCase()}
        </div>

        {/* Book Information */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="mb-1 text-[10px] font-bold tracking-[1px] text-leaf">
                {book.bookId}
              </p>

              <h2 className="font-display text-base font-medium">
                {book.title}
              </h2>

              <p className="mt-1 text-[11px] text-muted">
                {book.genre}
              </p>
            </div>

            <span
              className={`w-fit rounded-full px-2.5 py-1 text-[10px] font-bold ${
                isPublished
                  ? "bg-leaf-soft text-leaf"
                  : "bg-[#f5f5f5] text-muted"
              }`}
            >
              {book.status}
            </span>
          </div>

          {/* Basic Details */}
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <BookInfo
              label="ISBN"
              value={book.isbn || "—"}
            />

            <BookInfo
              label="Publication Date"
              value={
                book.publicationDate
                  ? new Date(book.publicationDate).toLocaleDateString(
                      "en-IN",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }
                    )
                  : "—"
              }
            />

            <BookInfo
              label="Copies Sold"
              value={book.totalCopiesSold.toLocaleString("en-IN")}
            />

            <BookInfo
              label="MRP"
              value={
                book.mrp
                  ? `₹${book.mrp.toLocaleString("en-IN")}`
                  : "—"
              }
            />
          </div>
        </div>

      </div>

      {/* Royalty Information */}
      <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#ebefec] pt-4 sm:grid-cols-3">
        <RoyaltyInfo
          label="Total Royalty"
          value={book.totalRoyaltyEarned}
        />

        <RoyaltyInfo
          label="Royalty Paid"
          value={book.royaltyPaid}
        />

        <RoyaltyInfo
          label="Royalty Pending"
          value={book.royaltyPending}
        />
      </div>

      {/* Availability */}
      {book.availableOn?.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#ebefec] pt-4">
          <ShoppingBag size={14} className="text-muted" />

          <span className="text-[10px] text-muted">
            Available on
          </span>

          {book.availableOn.map((platform) => (
            <span
              key={platform}
              className="rounded-full bg-[#f1f4f2] px-2 py-1 text-[10px] font-medium text-[#5c6761]"
            >
              {platform}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default BookCard
