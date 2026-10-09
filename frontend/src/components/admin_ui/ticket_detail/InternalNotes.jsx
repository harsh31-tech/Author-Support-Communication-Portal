import { StickyNote } from "lucide-react";

export default function InternalNotes({
  ticket,
  noteText,
  setNoteText,
  savingNote,
  noteError,
  onAddNote,
}) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6">
      <h2 className="mb-5 flex items-center gap-2 font-semibold text-gray-900">
        <StickyNote size={18} />
        Internal notes
      </h2>

      <div className="space-y-4">
        {ticket.notes?.length ? (
          ticket.notes.map((note) => (
            <div
              key={note.id || note.noteId}
              className="rounded-lg border border-amber-100 bg-amber-50 p-4"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-medium text-gray-900">
                  {note.admin?.name ||
                    note.author?.name ||
                    note.authorName ||
                    "Admin"}
                </span>

                <span className="text-xs text-gray-500">
                  {note.createdAt
                    ? new Date(note.createdAt).toLocaleString()
                    : ""}
                </span>
              </div>

              <p className="whitespace-pre-wrap text-sm leading-6 text-gray-700">
                {note.content || note.note}
              </p>
            </div>
          ))
        ) : (
          <p className="py-4 text-sm text-gray-500">No internal notes yet.</p>
        )}
      </div>

      {noteError && <p className="mt-4 text-sm text-red-600">{noteError}</p>}

      <form onSubmit={onAddNote} className="mt-5">
        <textarea
          value={noteText}
          onChange={(event) => setNoteText(event.target.value)}
          placeholder="Add an internal note for the support team..."
          rows={3}
          required
          className="w-full resize-y rounded-lg border border-gray-200 p-3 text-sm outline-none focus:border-gray-400"
        />

        <div className="mt-3 flex justify-end">
          <button
            type="submit"
            disabled={savingNote || !noteText.trim()}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {savingNote ? "Adding..." : "Add note"}
          </button>
        </div>
      </form>
    </section>
  );
}
