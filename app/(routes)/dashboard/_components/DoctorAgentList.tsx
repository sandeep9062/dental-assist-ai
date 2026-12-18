"use client";

import React from "react";
import { AIDoctorAgents } from "@/shared/list";
import DoctorAgentCard from "./DoctorAgentCard";

const DoctorAgentList = () => {
  return (
    <section
      aria-labelledby="specialists-title"
      className="relative px-2 sm:px-4 lg:px-6"
    >
      {/* Soft glow behind the heading, same as the landing page */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-32 w-[min(80vw,32rem)] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
      />

      <div className="relative mx-auto mb-8 max-w-2xl text-center md:mb-12">
        <h2
          id="specialists-title"
          className="text-balance text-2xl font-bold tracking-tight text-slate-700 md:text-3xl dark:text-slate-300"
        >
          Choose your AI dental specialist
        </h2>
        <p className="mt-3 text-pretty text-sm leading-relaxed text-neutral-600 md:text-base dark:text-neutral-400">
          Each specialist focuses on a different area of dental care. Pick the
          one that fits your concern and start a voice consultation.
        </p>
        <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
      </div>

      <ul className="relative grid grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {AIDoctorAgents.map((doctor) => (
          <li key={doctor.id} className="flex w-full justify-center">
            <DoctorAgentCard doctor={doctor} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default DoctorAgentList;
