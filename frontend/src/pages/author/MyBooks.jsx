import {
  BookOpen,
} from "lucide-react";
import { useEffect, useState } from "react";
import BookCard from "../../components/author_ui/book/BookCard";
import api from "../../api/axios";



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