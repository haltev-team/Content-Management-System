"use client";

import { useState, useTransition, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  createProgram,
  updateProgram,
  deleteProgram,
  togglePublished,
  toggleFeatured,
  getPrograms,
  type ProgramCreateInput,
} from "../../actions/programAction";
import { ProgramType, ProgramLevel, AudienceType } from "../../../generated/prisma/client";

type RawProgram = Awaited<ReturnType<typeof getPrograms>>[number];
type Program = Omit<RawProgram, "price" | "discounted_price" | "created_at" | "updated_at" | "category"> & {
  price: number | null;
  discounted_price: number | null;
  created_at: string;
  updated_at: string;
  category: (Omit<NonNullable<RawProgram["category"]>, "created_at" | "updated_at"> & { created_at: string; updated_at: string }) | null;
};

const EMPTY_FORM: ProgramCreateInput = {
  type: "bootcamp",
  title: "",
  slug: "",
  description: "",
  level: "beginner",
  audience: "professional",
  duration_weeks: undefined,
  price: undefined,
  is_published: false,
  is_featured: false,
};

function toSlug(val: string) {
  return val.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

export default function ProgramTestClient({ initial }: { initial: Program[] }) {
  const router = useRouter();
  const [programs, setPrograms] = useState<Program[]>(initial);
  useEffect(() => { setPrograms(initial); }, [initial]);
  const [form, setForm] = useState<ProgramCreateInput>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function refresh() {
    router.refresh();
  }

  function handleEdit(p: Program) {
    setEditingId(p.id);
    setForm({
      type: p.type,
      title: p.title,
      slug: p.slug,
      description: p.description ?? "",
      level: p.level ?? "beginner",
      audience: p.audience,
      duration_weeks: p.duration_weeks ?? undefined,
      price: p.price ? Number(p.price) : undefined,
      is_published: p.is_published,
      is_featured: p.is_featured,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleReset() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      try {
        if (editingId) {
          await updateProgram(editingId, form);
        } else {
          await createProgram(form);
        }
        handleReset();
        refresh();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      }
    });
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this program?")) return;
    startTransition(async () => {
      try {
        await deleteProgram(id);
        refresh();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Delete failed");
      }
    });
  }

  async function handleTogglePublished(p: Program) {
    startTransition(async () => {
      await togglePublished(p.id, !p.is_published);
      refresh();
    });
  }

  async function handleToggleFeatured(p: Program) {
    startTransition(async () => {
      await toggleFeatured(p.id, !p.is_featured);
      refresh();
    });
  }

  return (
    <div className="max-w-4xl mx-auto p-6 font-mono">
      <h1 className="text-lg font-bold mb-6 border-b pb-2">
        Program CRUD — Test Page
      </h1>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="mb-10 space-y-3">
        <div className="text-sm font-bold mb-1">
          {editingId ? `Editing #${editingId}` : "New Program"}
        </div>

        {error && (
          <div className="text-red-600 text-sm border border-red-300 p-2">{error}</div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <Field label="Title *">
            <input
              required
              className={input}
              value={form.title}
              onChange={(e) => {
                const title = e.target.value;
                setForm((f) => ({
                  ...f,
                  title,
                  slug: editingId ? f.slug : toSlug(title),
                }));
              }}
            />
          </Field>

          <Field label="Slug *">
            <input
              required
              className={input}
              value={form.slug}
              onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
            />
          </Field>

          <Field label="Type *">
            <select
              required
              className={input}
              value={form.type}
              onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as ProgramType }))}
            >
              {(["bootcamp", "reguler", "intensive", "certification"] as ProgramType[]).map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </Field>

          <Field label="Level">
            <select
              className={input}
              value={form.level ?? ""}
              onChange={(e) => setForm((f) => ({ ...f, level: e.target.value as ProgramLevel || undefined }))}
            >
              <option value="">— none —</option>
              {(["beginner", "intermediate", "advanced"] as ProgramLevel[]).map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </Field>

          <Field label="Audience *">
            <select
              required
              className={input}
              value={form.audience}
              onChange={(e) => setForm((f) => ({ ...f, audience: e.target.value as AudienceType }))}
            >
              {(["kids", "professional", "corporate"] as AudienceType[]).map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </Field>

          <Field label="Duration (weeks)">
            <input
              type="number"
              className={input}
              value={form.duration_weeks ?? ""}
              onChange={(e) => setForm((f) => ({ ...f, duration_weeks: e.target.value ? Number(e.target.value) : undefined }))}
            />
          </Field>

          <Field label="Price">
            <input
              type="number"
              className={input}
              value={form.price ?? ""}
              onChange={(e) => setForm((f) => ({ ...f, price: e.target.value ? Number(e.target.value) : undefined }))}
            />
          </Field>
        </div>

        <Field label="Description">
          <textarea
            rows={3}
            className={input}
            value={form.description ?? ""}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          />
        </Field>

        <div className="flex gap-4 text-sm">
          <label className="flex items-center gap-1 cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_published}
              onChange={(e) => setForm((f) => ({ ...f, is_published: e.target.checked }))}
            />
            Published
          </label>
          <label className="flex items-center gap-1 cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_featured}
              onChange={(e) => setForm((f) => ({ ...f, is_featured: e.target.checked }))}
            />
            Featured
          </label>
        </div>

        <div className="flex gap-2 pt-1">
          <button type="submit" disabled={isPending} className={btn}>
            {isPending ? "Saving…" : editingId ? "Update" : "Create"}
          </button>
          {editingId && (
            <button type="button" onClick={handleReset} className={btnGhost}>
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* LIST */}
      <div className="text-sm font-bold mb-2 border-b pb-1">
        Programs ({programs.length})
      </div>

      {programs.length === 0 ? (
        <p className="text-sm text-gray-400">No programs yet.</p>
      ) : (
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-left border-b text-gray-500">
              <th className="py-1 pr-3">ID</th>
              <th className="py-1 pr-3">Title</th>
              <th className="py-1 pr-3">Type</th>
              <th className="py-1 pr-3">Level</th>
              <th className="py-1 pr-3">Pub</th>
              <th className="py-1 pr-3">⭐</th>
              <th className="py-1"></th>
            </tr>
          </thead>
          <tbody>
            {programs.map((p) => (
              <tr key={p.id} className="border-b hover:bg-gray-50">
                <td className="py-1 pr-3 text-gray-400">{p.id}</td>
                <td className="py-1 pr-3 font-medium">{p.title}</td>
                <td className="py-1 pr-3 text-gray-500">{p.type}</td>
                <td className="py-1 pr-3 text-gray-500">{p.level ?? "—"}</td>
                <td className="py-1 pr-3">
                  <button
                    onClick={() => handleTogglePublished(p)}
                    className={`text-xs px-1 rounded ${p.is_published ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}
                  >
                    {p.is_published ? "yes" : "no"}
                  </button>
                </td>
                <td className="py-1 pr-3">
                  <button
                    onClick={() => handleToggleFeatured(p)}
                    className={`text-xs px-1 rounded ${p.is_featured ? "bg-yellow-100 text-yellow-700" : "bg-gray-100 text-gray-500"}`}
                  >
                    {p.is_featured ? "yes" : "no"}
                  </button>
                </td>
                <td className="py-1 flex gap-2">
                  <button onClick={() => handleEdit(p)} className="text-blue-600 hover:underline text-xs">
                    edit
                  </button>
                  <button onClick={() => handleDelete(p.id)} className="text-red-500 hover:underline text-xs">
                    delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="text-gray-500">{label}</span>
      {children}
    </label>
  );
}

const input = "border border-gray-300 px-2 py-1 text-sm font-mono w-full focus:outline-none focus:border-black";
const btn = "bg-black text-white px-4 py-1 text-sm disabled:opacity-50";
const btnGhost = "border border-gray-300 px-4 py-1 text-sm hover:bg-gray-50";
