
export default function TicketControls({
  status,
  setStatus,
  priority,
  setPriority,
  updating,
  updateError,
  onUpdateTicket,
}) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6">
      <h2 className="mb-5 font-semibold text-gray-900">
        Admin controls
      </h2>

      <form onSubmit={onUpdateTicket} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Status
          </label>

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-gray-400"
          >
            <option value="OPEN">Open</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="RESOLVED">Resolved</option>
            <option value="CLOSED">Closed</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Priority
          </label>

          <select
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-gray-400"
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="URGENT">Urgent</option>
          </select>
        </div>

        {updateError && (
          <p className="text-sm text-red-600">{updateError}</p>
        )}

        <button
          type="submit"
          disabled={updating}
          className="w-full rounded-lg bg-black px-4 py-3 text-sm font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {updating ? "Saving..." : "Save changes"}
        </button>
      </form>
    </section>
  );
}

