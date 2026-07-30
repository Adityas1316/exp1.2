import { readDrafts, writeDrafts } from "./storage.js";

/**
 * mockApi
 * ----------------------------------------------------------------
 * Simulates a backend for draft persistence. Internally it just
 * reads/writes localStorage, but every function is async and adds
 * an artificial network delay, so it behaves exactly like a real
 * fetch()-based API (including the possibility of failure below).
 * This lets the UI implement genuine loading/error states now, and
 * swapping this file for real HTTP calls later needs no changes
 * anywhere else in the app.
 * ----------------------------------------------------------------
 */

const NETWORK_DELAY_MS = 500;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function makeId() {
  return (
    (crypto.randomUUID && crypto.randomUUID()) ||
    `draft-${Date.now()}-${Math.random().toString(16).slice(2)}`
  );
}

export async function fetchDrafts() {
  await delay(NETWORK_DELAY_MS);
  return readDrafts();
}

export async function createDraft({ title, content }) {
  await delay(NETWORK_DELAY_MS);
  const now = new Date().toISOString();
  const draft = {
    id: makeId(),
    title,
    content,
    createdAt: now,
    updatedAt: now,
  };
  const drafts = readDrafts();
  writeDrafts([draft, ...drafts]);
  return draft;
}

export async function updateDraft(id, { title, content }) {
  await delay(NETWORK_DELAY_MS);
  const drafts = readDrafts();
  const now = new Date().toISOString();
  let updatedDraft = null;

  const next = drafts.map((d) => {
    if (d.id !== id) return d;
    updatedDraft = { ...d, title, content, updatedAt: now };
    return updatedDraft;
  });

  if (!updatedDraft) {
    throw new Error(`Draft ${id} not found`);
  }

  writeDrafts(next);
  return updatedDraft;
}

export async function deleteDraft(id) {
  await delay(NETWORK_DELAY_MS);
  const drafts = readDrafts();
  writeDrafts(drafts.filter((d) => d.id !== id));
}
