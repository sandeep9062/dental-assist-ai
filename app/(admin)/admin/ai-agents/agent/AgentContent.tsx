"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Loader2, Mic, Send, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { ACCEPTED_IMAGE_MIME_TYPES, MAX_IMAGE_FILE_SIZE } from "@/lib/upload";

type FormData = {
  name: string;
  image: string;
  specialist: string;
  description: string;
  voiceId: string;
  agentPrompt: string;
  promptVersion: string;
  active: boolean;
};

type DbAgent = {
  id: number;
  name: string;
  image: string;
  specialist: string;
  description: string;
  voiceId: string;
  agentPrompt: string;
  promptVersion: number;
  active: boolean;
  createdAt: string | null;
  updatedAt: string | null;
};

const initialForm: FormData = {
  name: "",
  image: "",
  specialist: "",
  description: "",
  voiceId: "",
  agentPrompt: "",
  promptVersion: "1",
  active: true,
};

export default function AgentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const agentId = searchParams.get("agentId");
  const isEdit = Boolean(agentId);

  const [form, setForm] = useState<FormData>({ ...initialForm });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fetching, setFetching] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [deleting, setDeleting] = useState(false);

  const busy = saving || fetching || deleting;

  const handleChange = (field: keyof FormData, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  // Fetch existing agent data when in edit mode
  useEffect(() => {
    if (!isEdit || !agentId) return;

    let cancelled = false;

    const loadAgent = async () => {
      setFetching(true);
      setError(null);

      try {
        const res = await fetch(`/api/admin/ai-agents?id=${agentId}`, {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Failed to load agent");
        }

        const data = await res.json();
        const agents: DbAgent[] = data?.agents ?? [];

        if (!cancelled) {
          if (agents.length > 0) {
            const a = agents[0];
            setForm({
              name: a.name,
              image: a.image,
              specialist: a.specialist,
              description: a.description,
              voiceId: a.voiceId,
              agentPrompt: a.agentPrompt,
              promptVersion: String(a.promptVersion ?? 1),
              active: a.active,
            });
          } else {
            setError("Agent not found");
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load agent");
        }
      } finally {
        if (!cancelled) {
          setFetching(false);
        }
      }
    };

    loadAgent();
    return () => {
      cancelled = true;
    };
  }, [isEdit, agentId]);

  // Keep preview in sync with the URL field, unless a local file is chosen
  useEffect(() => {
    if (!selectedFile) {
      setImagePreview(form.image || null);
    }
  }, [form.image, selectedFile]);

  // Validate + stage a file (used by both the file picker and drag & drop)
  const stageFile = (file: File) => {
    if (!ACCEPTED_IMAGE_MIME_TYPES.includes(file.type)) {
      toast.error("Only JPG, PNG and WebP images are allowed.");
      return;
    }
    if (file.size > MAX_IMAGE_FILE_SIZE) {
      toast.error("Image must be 5 MB or smaller.");
      return;
    }

    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setImagePreview(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) stageFile(file);
    e.target.value = ""; // allow re-selecting the same file
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    if (busy) return;
    const file = e.dataTransfer.files?.[0];
    if (file) stageFile(file);
  };

  const uploadSelectedFile = async (file: File): Promise<string> => {
    const body = new window.FormData();
    body.append("image", file);

    const res = await fetch(
      "/api/admin/ai-agents-upload/image" + (agentId ? `?id=${agentId}` : ""),
      { method: "POST", credentials: "include", body },
    );

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "Failed to upload image");
    }

    return data.imageUrl as string;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      // Upload first, and use the returned URL directly: setForm is async,
      // so form.image would still be stale when the request body is built.
      let imageUrl = form.image;

      if (selectedFile) {
        setUploadingImage(true);
        imageUrl = await uploadSelectedFile(selectedFile);
        setForm((prev) => ({ ...prev, image: imageUrl }));
        setImagePreview(imageUrl);
        setSelectedFile(null); // don't re-upload if saving fails and is retried
        toast.success("Image uploaded successfully");
      }

      const payload = {
        name: form.name,
        image: imageUrl,
        specialist: form.specialist,
        description: form.description,
        voiceId: form.voiceId,
        agentPrompt: form.agentPrompt,
        promptVersion: parseInt(form.promptVersion, 10) || 1,
        active: form.active,
      };

      const res = await fetch(
        isEdit ? `/api/admin/ai-agents?id=${agentId}` : "/api/admin/ai-agents",
        {
          method: isEdit ? "PATCH" : "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.error ||
            (isEdit ? "Failed to update agent" : "Failed to create agent"),
        );
      }

      toast.success(isEdit ? "AI agent updated" : "AI agent created");
      router.push("/admin/ai-agents");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to save agent";
      setError(message);
      toast.error(message);
    } finally {
      setUploadingImage(false);
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!agentId) return;

    const confirmed = window.confirm(
      `Delete "${form.name || "this agent"}"? This cannot be undone.`,
    );
    if (!confirmed) return;

    setDeleting(true);
    setError(null);

    try {
      const res = await fetch(`/api/admin/ai-agents?id=${agentId}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to delete agent");
      }

      toast.success("AI agent deleted");
      router.push("/admin/ai-agents");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to delete agent";
      setError(message);
      toast.error(message);
      setDeleting(false);
    }
  };

  return (
    <>
      <Link
        href="/admin/ai-agents"
        className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 mb-6"
      >
        <ArrowLeft className="size-4" aria-hidden /> Back to AI agents
      </Link>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50/70 p-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-900/20 dark:text-red-300 mb-6">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl">
        <div className="flex items-center gap-2 mb-6">
          <h1 className="text-2xl font-bold text-slate-700 dark:text-slate-100">
            {isEdit ? "Edit AI Agent" : "Add AI Agent"}
          </h1>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="agent-name">Name</Label>
            <Input
              id="agent-name"
              required
              placeholder="e.g. Dr. Sarah Chen"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="w-full"
              disabled={busy}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="agent-specialist">Specialist</Label>
            <Input
              id="agent-specialist"
              required
              placeholder="e.g. General Dentist AI"
              value={form.specialist}
              onChange={(e) => handleChange("specialist", e.target.value)}
              className="w-full"
              disabled={busy}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="agent-image-url">Image URL</Label>
          <Input
            id="agent-image-url"
            // Not required when a file is staged for upload
            required={!selectedFile}
            placeholder="https://example.com/agent.png"
            value={form.image}
            onChange={(e) => handleChange("image", e.target.value)}
            className="w-full"
            disabled={busy}
          />
          <p className="text-xs text-neutral-500">
            Public URL of the agent's portrait image, or upload one below.
          </p>
        </div>

        {/* Drag and drop image upload */}
        <div className="mt-3">
          <Label>Or upload image</Label>
          <div
            role="button"
            tabIndex={0}
            onClick={() => !busy && fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if ((e.key === "Enter" || e.key === " ") && !busy) {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            onDragOver={(e) => {
              e.preventDefault();
              if (!busy) setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl cursor-pointer p-6 text-center transition-colors ${
              dragging
                ? "border-blue-500 bg-blue-50/50 dark:bg-blue-900/10"
                : "border-neutral-300 dark:border-neutral-700"
            }`}
          >
            <p className="text-sm text-neutral-500 mb-2">
              {selectedFile
                ? `Selected: ${selectedFile.name}`
                : "Drag & drop an image or click to upload"}
            </p>
            <p className="text-xs text-neutral-400 mb-3">
              JPG, PNG or WebP, up to 5 MB
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept={ACCEPTED_IMAGE_MIME_TYPES.join(",")}
              className="hidden"
              onChange={handleFileChange}
            />
            {/* type="button" so it doesn't submit the form */}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                fileInputRef.current?.click();
              }}
              disabled={busy}
            >
              Browse Files
            </Button>
          </div>
          {imagePreview && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imagePreview}
              alt="Agent preview"
              className="mt-3 w-full max-w-xs rounded object-cover"
              style={{ maxHeight: 200 }}
            />
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="agent-voice-id">Voice ID</Label>
          <Input
            id="agent-voice-id"
            required
            placeholder="e.g. Gianna"
            value={form.voiceId}
            onChange={(e) => handleChange("voiceId", e.target.value)}
            className="w-full"
            disabled={busy}
          />
          <p className="text-xs text-neutral-500">
            Voice ID used for the agent's speech synthesis.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="agent-description">Description</Label>
          <Textarea
            id="agent-description"
            required
            rows={3}
            placeholder="Short description of the agent's specialty"
            value={form.description}
            onChange={(e) => handleChange("description", e.target.value)}
            className="w-full"
            disabled={busy}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="agent-prompt">Agent Prompt (Instructions)</Label>
          <Textarea
            id="agent-prompt"
            required
            rows={10}
            placeholder="You are a helpful dental assistant..."
            value={form.agentPrompt}
            onChange={(e) => handleChange("agentPrompt", e.target.value)}
            className="w-full font-mono text-sm"
            disabled={busy}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2 items-end">
          <div className="space-y-2">
            <Label htmlFor="agent-prompt-version">Prompt Version</Label>
            <Input
              id="agent-prompt-version"
              type="number"
              min={1}
              step={1}
              value={form.promptVersion}
              onChange={(e) => handleChange("promptVersion", e.target.value)}
              className="w-full"
              disabled={busy}
            />
          </div>
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => handleChange("active", e.target.checked)}
                className="rounded border-neutral-300 text-blue-600 focus:ring-blue-500"
                disabled={busy}
              />
              Active
            </Label>
            <p className="text-xs text-neutral-500">
              Inactive agents are hidden from patients.
            </p>
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="submit" disabled={busy} className="flex-1">
            {saving ? (
              <span className="flex items-center gap-2">
                <Loader2 className="size-4 animate-spin" aria-hidden />
                {uploadingImage
                  ? "Uploading image…"
                  : isEdit
                    ? "Updating…"
                    : "Creating…"}
              </span>
            ) : (
              <span className="flex items-center gap-2">
                {isEdit ? (
                  <Mic className="size-4" aria-hidden />
                ) : (
                  <Send className="size-4" aria-hidden />
                )}
                {isEdit ? "Update Agent" : "Create Agent"}
              </span>
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/admin/ai-agents")}
            disabled={busy}
          >
            Cancel
          </Button>
          {isEdit && (
            <Button
              type="button"
              variant="destructive"
              onClick={handleDelete}
              disabled={busy}
            >
              {deleting ? (
                <Loader2 className="size-4 animate-spin" aria-hidden />
              ) : (
                <Trash2 className="size-4" aria-hidden />
              )}
              {deleting ? "Deleting…" : "Delete"}
            </Button>
          )}
        </div>
      </form>

      {fetching && !error && (
        <p className="px-4 py-12 text-center text-sm text-neutral-500">
          Loading agent…
        </p>
      )}
    </>
  );
}
