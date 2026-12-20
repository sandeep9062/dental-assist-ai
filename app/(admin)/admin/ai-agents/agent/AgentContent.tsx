"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Mic, Send, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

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
  const [imagePreview, setImagePreview] = useState<string | null>(form.image || null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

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

  // Update image preview when form.image changes
  useEffect(() => {
    setImagePreview(form.image || null);
  }, [form.image]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (readerEvent) => {
        setImagePreview(readerEvent.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    // Upload image to Cloudinary if a new file was selected
    if (selectedFile) {
      setUploadingImage(true);

      const formData = new FormData();
      formData.append("image", selectedFile);
      formData.append("id", agentId || "");

      const uploadRes = await fetch(
        "/api/admin/ai-agents-upload/image?id=" + (agentId || ""),
        {
          method: "POST",
          credentials: "include",
          body: formData,
        },
      );

      const uploadData = await uploadRes.json();

      if (!uploadRes.ok) {
        throw new Error(uploadData.error || "Failed to upload image");
      }

      // Update form image with Cloudinary URL
      setForm((prev) => ({ ...prev, image: uploadData.imageUrl }));
      setImagePreview(uploadData.imageUrl);
      toast.success("Image uploaded successfully");
    }

    try {
      if (isEdit && agentId) {
        const res = await fetch(`/api/admin/ai-agents?id=${agentId}`, {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name,
            image: form.image,
            specialist: form.specialist,
            description: form.description,
            voiceId: form.voiceId,
            agentPrompt: form.agentPrompt,
            promptVersion: parseInt(form.promptVersion, 10) || 1,
            active: form.active,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Failed to update agent");
        }

        toast.success("AI agent updated");
        router.push("/admin/ai-agents");
      } else {
        const res = await fetch("/api/admin/ai-agents", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name,
            image: form.image,
            specialist: form.specialist,
            description: form.description,
            voiceId: form.voiceId,
            agentPrompt: form.agentPrompt,
            promptVersion: parseInt(form.promptVersion, 10) || 1,
            active: form.active,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Failed to create agent");
        }

        toast.success("AI agent created");
        router.push("/admin/ai-agents");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save agent");
      toast.error(err instanceof Error ? err.message : "Failed to save agent");
    } finally {
      setSaving(false);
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
            <Label>Name</Label>
            <Input
              required
              placeholder="e.g. Dr. Sarah Chen"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="w-full"
              disabled={saving || fetching}
            />
          </div>
          <div className="space-y-2">
            <Label>Specialist</Label>
            <Input
              required
              placeholder="e.g. General Dentist AI"
              value={form.specialist}
              onChange={(e) => handleChange("specialist", e.target.value)}
              className="w-full"
              disabled={saving || fetching}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Image URL</Label>
          <Input
            required
            placeholder="https://example.com/agent.png"
            value={form.image}
            onChange={(e) => handleChange("image", e.target.value)}
            className="w-full"
            disabled={saving || fetching}
          />
          <p className="text-xs text-neutral-500">
            Public URL of the agent's portrait image.
          </p>
        </div>

        {/* Drag and drop image upload */}
        <div className="mt-3">
          <Label>Or upload image</Label>
          <div className="border-2 border-dashed rounded-xl cursor-pointer p-6 text-center transition-colors">
            <p className="text-sm text-neutral-500 mb-2">
              Drag & drop an image or click to upload
            </p>
            <input
              id="image-drop-input"
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) => {
                if (e.target.files?.[0]) {
                  const file = e.target.files[0];
                  const reader = new FileReader();
                  reader.onload = (readerEvent) => {
                    setImagePreview(readerEvent.target?.result as string);
                    setSelectedFile(file);
                  };
                  reader.readAsDataURL(file);
                }
              }}
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => document.getElementById("image-drop-input")?.click()}
              disabled={saving || fetching}
            >
              Browse Files
            </Button>
          </div>
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Agent preview"
              className="mt-3 w-full max-w-xs rounded object-cover"
              style={{ maxHeight: 200 }}
            />
          )}
        </div>

        <div className="space-y-2">
          <Label>Voice ID</Label>
          <Input
            required
            placeholder="e.g. Gianna"
            value={form.voiceId}
            onChange={(e) => handleChange("voiceId", e.target.value)}
            className="w-full"
            disabled={saving || fetching}
          />
          <p className="text-xs text-neutral-500">
            Voice ID used for the agent's speech synthesis.
          </p>
        </div>

        <div className="space-y-2">
          <Label>Description</Label>
          <Textarea
            required
            rows={3}
            placeholder="Short description of the agent's specialty"
            value={form.description}
            onChange={(e) => handleChange("description", e.target.value)}
            className="w-full"
            disabled={saving || fetching}
          />
        </div>

        <div className="space-y-2">
          <Label>Agent Prompt (Instructions)</Label>
          <Textarea
            required
            rows={10}
            placeholder="You are a helpful dental assistant..."
            value={form.agentPrompt}
            onChange={(e) => handleChange("agentPrompt", e.target.value)}
            className="w-full font-mono text-sm"
            disabled={saving || fetching}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2 items-end">
          <div className="space-y-2">
            <Label>Prompt Version</Label>
            <Input
              type="number"
              value={form.promptVersion}
              onChange={(e) => handleChange("promptVersion", e.target.value)}
              className="w-full"
              disabled={saving || fetching}
            />
          </div>
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => handleChange("active", e.target.checked)}
                className="rounded border-neutral-300 text-blue-600 focus:ring-blue-500"
                disabled={saving || fetching}
              />
              Active
            </Label>
            <p className="text-xs text-neutral-500">
              Inactive agents are hidden from patients.
            </p>
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <Button
            type="submit"
            disabled={saving || fetching}
            className="flex-1"
          >
            {saving ? (
              <span className="flex items-center gap-2">
                <Save className="size-4" aria-hidden />{" "}
                {isEdit ? "Updating…" : "Creating…"}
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
            disabled={saving || fetching}
          >
            Cancel
          </Button>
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
