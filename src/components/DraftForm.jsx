import { useState, useEffect } from "react";
import "./DraftForm.css";

const EMPTY = { title: "", content: "" };

/**
 * Create/edit form for a single draft.
 * `editingDraft` is null when creating a new draft, or a draft
 * object when editing an existing one (the form pre-fills and
 * switches its button label accordingly).
 */
export default function DraftForm({ editingDraft, saving, onSubmit, onCancelEdit }) {
  const [values, setValues] = useState(EMPTY);

  // When the parent hands us a draft to edit, load it into the form.
  // When editing is cancelled/finished, clear back to empty.
  useEffect(() => {
    setValues(editingDraft ? { title: editingDraft.title, content: editingDraft.content } : EMPTY);
  }, [editingDraft]);

  const isEditing = editingDraft != null;
  const isValid = values.title.trim().length > 0 || values.content.trim().length > 0;

  function handleChange(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!isValid) return;
    const ok = await onSubmit(values);
    if (ok && !isEditing) {
      setValues(EMPTY); // clear the form after creating a new draft
    }
  }

  return (
    <form className="draft-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Draft title"
        value={values.title}
        onChange={(e) => handleChange("title", e.target.value)}
      />
      <textarea
        placeholder="Write your draft content here…"
        value={values.content}
        onChange={(e) => handleChange("content", e.target.value)}
      />
      <div className="draft-form-actions">
        {isEditing && (
          <button type="button" className="secondary" onClick={onCancelEdit} disabled={saving}>
            Cancel
          </button>
        )}
        <button type="submit" className="primary" disabled={!isValid || saving}>
          {saving ? "Saving…" : isEditing ? "Update Draft" : "Save Draft"}
        </button>
      </div>
    </form>
  );
}
