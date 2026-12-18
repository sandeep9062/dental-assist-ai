"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export type doctorAgent = {
  id: number;
  name: string;
  image: string;
  specialist: string;
  voiceId: string;
  description: string;
  agentPrompt: string;
};

type Props = {
  doctor: doctorAgent;
};

const DoctorAgentCard = ({ doctor }: Props) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleCallRequest = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const res = await fetch("/api/session-chat", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          selectedDoctor: doctor,
          notes: doctor.description,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Failed to create session.");

      toast.success("Consultation started");
      router.push(`/dashboard/medical-agent/${data.sessionId}`);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      console.error("DoctorAgentCard:", error);
      setLoading(false);
    }
  };

  return (
    <article className="group relative flex w-full max-w-sm flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white/60 p-2 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/10 dark:border-neutral-800 dark:bg-neutral-900/60">
      {/* Accent line, same as the rest of the app */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Photo */}
      <div className="relative overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-800">
        <Image
          src={doctor.image}
          alt={`Portrait of ${doctor.name}`}
          width={300}
          height={200}
          className="h-52 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        {/* Specialty badge on the photo */}
        <span className="absolute bottom-2 left-2 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-blue-600 shadow-sm backdrop-blur-sm dark:bg-neutral-950/80 dark:text-blue-400">
          {doctor.specialist}
        </span>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
        <h3 className="text-lg font-bold tracking-tight text-slate-700 dark:text-slate-200">
          {doctor.name}
        </h3>
        <p className="mt-2 line-clamp-3 text-pretty text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          {doctor.description}
        </p>

        <Button
          className="mt-5 w-full gap-2 transition-all duration-300 hover:shadow-md focus-visible:ring-2 focus-visible:ring-offset-2"
          onClick={handleCallRequest}
          disabled={loading}
          aria-label={`Start consultation with ${doctor.name}`}
        >
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Starting...
            </>
          ) : (
            <>
              Start Consultation
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden
              />
            </>
          )}
        </Button>
      </div>
    </article>
  );
};

export default DoctorAgentCard;
