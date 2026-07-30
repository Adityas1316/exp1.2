import { useState, useEffect, useCallback } from "react";
import * as mockApi from "../utils/mockApi.js";

/**
 * useDrafts
 * ----------------------------------------------------------------
 * Owns all draft state and exposes CRUD actions plus loading /
 * saving / deleting / error flags, so components can show proper
 * feedback (spinners, disabled buttons, error banners) while the
 * simulated async calls are in flight.
 * ----------------------------------------------------------------
 */
export function useDrafts() {
  const [drafts, setDrafts] = useState([]);
  const [loading, setLoading] = useState(true); // initial fetch
  const [saving, setSaving] = useState(false); // create/update in flight
  const [deletingId, setDeletingId] = useState(null); // which draft is being removed
  const [error, setError] = useState("");

  const loadDrafts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await mockApi.fetchDrafts();
      setDrafts(data);
    } catch (err) {
      setError("Could not load drafts. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDrafts();
  }, [loadDrafts]);

  const addDraft = useCallback(async ({ title, content }) => {
    setSaving(true);
    setError("");
    try {
      const created = await mockApi.createDraft({ title, content });
      setDrafts((prev) => [created, ...prev]);
      return created;
    } catch (err) {
      setError("Could not save draft. Please try again.");
      return null;
    } finally {
      setSaving(false);
    }
  }, []);

  const editDraft = useCallback(async (id, { title, content }) => {
    setSaving(true);
    setError("");
    try {
      const updated = await mockApi.updateDraft(id, { title, content });
      setDrafts((prev) => prev.map((d) => (d.id === id ? updated : d)));
      return updated;
    } catch (err) {
      setError("Could not update draft. Please try again.");
      return null;
    } finally {
      setSaving(false);
    }
  }, []);

  const removeDraft = useCallback(async (id) => {
    setDeletingId(id);
    setError("");
    try {
      await mockApi.deleteDraft(id);
      setDrafts((prev) => prev.filter((d) => d.id !== id));
    } catch (err) {
      setError("Could not delete draft. Please try again.");
    } finally {
      setDeletingId(null);
    }
  }, []);

  return {
    drafts,
    loading,
    saving,
    deletingId,
    error,
    addDraft,
    editDraft,
    removeDraft,
    reload: loadDrafts,
  };
}
