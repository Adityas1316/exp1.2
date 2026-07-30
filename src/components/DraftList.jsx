import "./DraftList.css";

function formatTime(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function preview(text) {
  if (!text) return "(no content)";
  return text.length > 120 ? text.slice(0, 120) + "…" : text;
}

/**
 * Displays the saved drafts and lets the user edit or delete each
 * one. Purely presentational — all state/async logic lives in the
 * useDrafts hook.
 */
export default function DraftList({ drafts, loading, deletingId, activeDraftId, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="draft-loading">
        <span className="spinner" aria-hidden="true" />
        Loading drafts…
      </div>
    );
  }

  if (drafts.length === 0) {
    return <p className="empty-hint">No drafts yet. Fill in the form above and click "Save Draft".</p>;
  }

  return (
    <ul className="draft-list">
      {drafts.map((draft) => (
        <li key={draft.id} className={"draft-card" + (draft.id === activeDraftId ? " active" : "")}>
          <div className="draft-card-main">
            <h3>{draft.title || "Untitled draft"}</h3>
            <p>{preview(draft.content)}</p>
            <span className="draft-time">Updated {formatTime(draft.updatedAt)}</span>
          </div>
          <div className="draft-card-actions">
            <button className="link-btn" onClick={() => onEdit(draft)}>
              Edit
            </button>
            <button
              className="link-btn danger"
              onClick={() => onDelete(draft.id)}
              disabled={deletingId === draft.id}
            >
              {deletingId === draft.id ? "Deleting…" : "Delete"}
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
