import {
  BookOpen,
  ChevronRight,
  IndianRupee,
  ShoppingBag,
} from "lucide-react";
import { useEffect, useState } from "react";
import api from "../../api/axios";

function BookCard({ book }) {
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

        <ChevronRight
          size={18}
          className="mt-1 hidden shrink-0 sm:block"
        />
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

function BookInfo({ label, value }) {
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

function RoyaltyInfo({ label, value }) {
  return (
    <div>
      <p className="text-[10px] text-muted">
        {label}
      </p>

      <div className="mt-1 flex items-center gap-0.5 text-[13px] font-semibold">
        <IndianRupee size={12} />
        {value.toLocaleString("en-IN")}
      </div>
    </div>
  );
}

export default function MyBooks() {
  const [books, setBooks] = useState([]);
  const [author, setAuthor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await api.get("/author/books");

        console.log("AUTHOR BOOKS:", response.data);

        setBooks(response.data.books);
        setAuthor(response.data.author);
      } catch (error) {
        console.error("BOOKS ERROR:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load books"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading books...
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

  return (
    <div className="min-h-screen bg-canvas">
      <main className="mx-auto max-w-[1200px] px-4 pb-16 pt-7 sm:px-6 lg:px-9">

        {/* Header */}
        <section className="mb-7">
          <div className="mb-2 flex items-center gap-2 text-[10px] font-bold tracking-[1.3px] text-leaf">
            <BookOpen size={13} />
            MY BOOKS
          </div>

          <div className="flex items-end justify-between">
            <div>
              <h1 className="font-display text-[25px] font-medium tracking-[-.7px] sm:text-[27px]">
                My Books
              </h1>

              <p className="mt-1.5 text-sm text-muted">
                All books associated with your author account.
              </p>
            </div>

            <span className="text-[11px] text-muted">
              {books.length}{" "}
              {books.length === 1 ? "book" : "books"}
            </span>
          </div>
        </section>

        {/* Books */}
        <section className="grid gap-4">
          {books.length > 0 ? (
            books.map((book) => (
              <BookCard
                key={book.id}
                book={book}
              />
            ))
          ) : (
            <div className="rounded-[10px] border border-line bg-white py-14 text-center">
              <BookOpen
                size={24}
                className="mx-auto text-muted"
              />

              <p className="mt-3 text-sm font-semibold">
                No books found
              </p>

              <p className="mt-1 text-[11px] text-muted">
                You currently have no books associated with your account.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}