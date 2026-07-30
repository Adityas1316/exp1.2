import { useState } from "react";
import { useDrafts } from "../hooks/useDrafts.js";
import DraftForm from "./DraftForm.jsx";
import DraftList from "./DraftList.jsx";
import Toast from "./Toast.jsx";
import "./DraftManager.css";

export default function DraftManager() {
  const { drafts, loading, saving, deletingId, error, addDraft, editDraft, removeDraft } =
    useDrafts();
  const [editingDraft, setEditingDraft] = useState(null); // null = creating new
  const [statusMsg, setStatusMsg] = useState("");

  function flashStatus(msg) {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(""), 3000);
  }

  async function handleSubmit(values) {
    if (editingDraft) {
      const updated = await editDraft(editingDraft.id, values);
      if (updated) {
        flashStatus("Draft updated.");
        setEditingDraft(null);
        return true;
      }
      return false;
    }
    const created = await addDraft(values);
    if (created) {
      flashStatus("Draft saved.");
      return true;
    }
    return false;
  }

  function handleEdit(draft) {
    setEditingDraft(draft);
    flashStatus("Editing draft — make your changes and click Update Draft.");
  }

  function handleCancelEdit() {
    setEditingDraft(null);
  }

  async function handleDelete(id) {
    await removeDraft(id);
    if (editingDraft?.id === id) {
      setEditingDraft(null);
    }
  }

  return (
    <div className="page">
      <h1>Draft Manager</h1>
      <p className="subtitle">Create, edit, and manage your drafts — saved locally in your browser.</p>

      <div className="card">
        <h2>{editingDraft ? "Edit draft" : "New draft"}</h2>
        <DraftForm
          editingDraft={editingDraft}
          saving={saving}
          onSubmit={handleSubmit}
          onCancelEdit={handleCancelEdit}
        />
        <Toast message={statusMsg} kind="ok" />
      </div>

      <div className="card">
        <h2>Saved drafts</h2>
        {error && <Toast message={error} kind="error" />}
        <DraftList
          drafts={drafts}
          loading={loading}
          deletingId={deletingId}
          activeDraftId={editingDraft?.id}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}
