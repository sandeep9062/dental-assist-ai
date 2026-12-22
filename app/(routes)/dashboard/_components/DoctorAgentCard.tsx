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
      toast.error("Couldn't start the consultation. Please try again.");
      console.error("DoctorAgentCard:", error);
      setLoading(false);
    }
  };

  return (
    <article className="group relative flex aspect-[3/4] w-full max-w-xs flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-2xl hover:shadow-blue-500/15 dark:border-neutral-800 dark:bg-neutral-900">
      {/* Photo: exactly 80% of the card */}
      <div className="relative h-[80%] shrink-0 overflow-hidden bg-neutral-100 dark:bg-neutral-800">
        <Image
          src={doctor.image}
          alt={`Portrait of ${doctor.name}`}
          fill
          sizes="(max-width: 640px) 100vw, 320px"
          className="object-cover object-top transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
        />

        {/* Darkens the lower photo so the text stays readable */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
        />

        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <h3 className="text-xl font-semibold leading-tight tracking-tight">
            {doctor.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-blue-300">
            {doctor.specialist}
          </p>

          {/* Always visible on touch screens, revealed on hover or focus with a mouse */}
          <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-300 motion-reduce:transition-none [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:group-focus-within:grid-rows-[1fr] [@media(hover:hover)]:group-hover:grid-rows-[1fr]">
            <div className="overflow-hidden">
              <p className="line-clamp-2 pt-2 text-sm leading-relaxed text-white/85">
                {doctor.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action: the remaining 20% */}
      <div className="flex flex-1 items-center px-3">
        <Button
          className="h-11 w-full gap-2 rounded-lg bg-black text-white hover:bg-black/80 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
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
              Start consultation
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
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
