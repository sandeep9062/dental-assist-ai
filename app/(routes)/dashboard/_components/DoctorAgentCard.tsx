"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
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

  const handleCallRequest = async () => {
    toast.success("Consultation started");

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

      router.push(`/dashboard/medical-agent/${data.sessionId}`);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      console.log("agenet card", error);
    }
  };

  return (
    <div className="group relative flex flex-col justify-between bg-white border border-[#F07832] rounded-xl shadow-md transition-transform duration-300 hover:scale-[1.02] hover:shadow-[#F07832]/30 hover:shadow-xl overflow-hidden max-w-sm w-full">
      <div className="p-1">
        <Image
          src={doctor.image}
          alt={`Doctor ${doctor.name}`}
          width={300}
          height={200}
          className="rounded-lg object-fit w-full h-52"
        />
        <div className="text-center mt-4">
          <h3 className="text-lg font-bold text-[#F07832]">{doctor.name}</h3>
          <p className="text-gray-600 font-semibold text-sm mt-1">{doctor.specialist}</p>
          <p className="text-gray-700 text-sm mt-2">{doctor.description}</p>
        </div>
      </div>

      <div className="p-4 pt-0 mt-auto">
        <Button
          className="w-full bg-[#F07832] hover:bg-[#E86620] text-white text-sm transition-all duration-200"
          onClick={handleCallRequest}
        >
          Start Consultation
        </Button>
      </div>

      {/* Hover Effect - Medical glow */}
      <div className="absolute inset-0 bg-[#F07832] opacity-0 group-hover:opacity-50 transition-opacity duration-300 pointer-events-none" />
    </div>
  );
};

export default DoctorAgentCard;
