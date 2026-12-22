"use client";

import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { doctorAgent } from "../../_components/DoctorAgentCard";
import { Info, Loader2, Mic, MicOff, Phone, PhoneOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Vapi from "@vapi-ai/web";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { ToothSelector } from "@/components/ToothSelector";
import { ContactInputs } from "@/components/ContactInputs";
import {
  AppointmentPicker,
  AppointmentSummary,
} from "@/components/AppointmentPicker";
import { useToothAgent } from "@/hooks/useToothAgent";
import { useVapiToothBridge, type VapiLike } from "@/hooks/useVapiToothBridge";
import { useBookingAgent } from "@/hooks/useBookingAgent";
import { TOOTH_AGENT_PROMPT, TOOTH_TOOLS } from "@/lib/vapi-tooth-tools";
import { BOOKING_AGENT_PROMPT, BOOKING_TOOLS } from "@/lib/vapi-booking-tools";
import { DENTAL_RULES } from "@/lib/vapi-dental-rules";

type SessionDetails = {
  id: number;
  notes: string;
  sessionId: string;
  report: JSON;
  selectedDoctor: doctorAgent;
  createdOn: string;
};

type Message = {
  role: string;
  text: string;
};

const formatTime = (totalSeconds: number) => {
  const m = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const s = (totalSeconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
};

const MedicalVoiceAgent = () => {
  const [callStarted, setCallStarted] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // loading the session
  const [ending, setEnding] = useState(false); // ending call + report
  const [muted, setMuted] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [currentRole, setCurrentRole] = useState<string | null>(null);
  const [liveTranscript, setLiveTranscript] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [sessionDetail, setSessionDetail] = useState<SessionDetails | null>(
    null,
  );

  // A ref (not state) so the unmount cleanup always sees the live instance
  const vapiRef = useRef<any>(null);
  // Same instance as state, so the tooth and booking hooks can subscribe to it
  const [vapiClient, setVapiClient] = useState<VapiLike | null>(null);
  const transcriptEndRef = useRef<HTMLDivElement | null>(null);

  // Tooth chart: state + the two-way link with the voice agent
  const teeth = useToothAgent();
  const {
    handleChange: handleTeethChange,
    handleActiveToothChange,
    sendContext,
  } = useVapiToothBridge(vapiClient, teeth);
  const chartRef = useRef<HTMLDivElement | null>(null);

  // Typed phone/locality fallback + calendar booking, driven by agent tools
  const booking = useBookingAgent(
    vapiClient as unknown as Parameters<typeof useBookingAgent>[0],
  );
  const bookingRef = useRef<HTMLDivElement | null>(null);

  const router = useRouter();
  const { sessionId } = useParams();

  const cleanupVapi = useCallback(() => {
    const vapi = vapiRef.current;
    if (vapi) {
      try {
        vapi.removeAllListeners?.();
        vapi.stop?.();
        vapi.destroy?.();
      } catch (err) {
        console.warn("Vapi cleanup error:", err);
      }
      vapiRef.current = null;
    }
    setVapiClient(null);
    setCallStarted(false);
    setConnecting(false);
    setMuted(false);
    setCurrentRole(null);
    setLiveTranscript("");
  }, []);

  const fetchSessionDetails = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(
        `/api/session-chat?sessionId=${sessionId}`,
        { withCredentials: true },
      );
      setSessionDetail(response.data);
    } catch (error) {
      console.error("Session fetch error:", error);
      toast.error("Failed to load session details.");
    } finally {
      setIsLoading(false);
    }
  }, [sessionId]);

  const startCall = () => {
    if (!sessionDetail) {
      toast.error("Session details missing.");
      return;
    }

    if (callStarted || connecting || vapiRef.current) {
      toast.warning("Call already in progress.");
      return;
    }

    const { selectedDoctor } = sessionDetail;

    if (!selectedDoctor.voiceId || !selectedDoctor.agentPrompt) {
      toast.error("Doctor voice configuration missing.");
      return;
    }

    const apiKey = process.env.NEXT_PUBLIC_VAPI_API_KEY;
    if (!apiKey) {
      toast.error("Vapi API Key missing.");
      return;
    }

    const vapi = new Vapi(apiKey);
    vapiRef.current = vapi;
    setVapiClient(vapi as unknown as VapiLike);
    setConnecting(true);
    setSeconds(0);

    // Register listeners before starting, so no early event is missed
    vapi.on("call-start", () => {
      setConnecting(false);
      setCallStarted(true);
    });

    vapi.on("call-end", () => {
      cleanupVapi();
    });

    vapi.on("message", (message: any) => {
      if (message.type === "transcript") {
        const { role, transcriptType, transcript } = message;
        if (transcriptType === "partial") {
          setLiveTranscript(transcript);
          setCurrentRole(role);
        } else if (transcriptType === "final") {
          setMessages((prev) => [...prev, { role, text: transcript }]);
          setLiveTranscript("");
          setCurrentRole(null);
        }
      }
    });

    vapi.on("speech-start", () => setCurrentRole("assistant"));
    vapi.on("speech-end", () => setCurrentRole("user"));

    vapi.on("error", (err: unknown) => {
      console.error("Vapi runtime error:", err);

      // Extract a user-friendly message from the Vapi error payload
      let errorMessage = "Call error occurred.";
      try {
        const e = err as {
          error?: { message?: string; statusCode?: number; error?: string };
        };
        const msg = e.error?.message || e.error?.error;
        if (msg) {
          errorMessage = String(msg);
        }
      } catch {
        // keep default message
      }

      // Wallet balance specific guidance
      if (
        errorMessage.toLowerCase().includes("wallet balance") ||
        errorMessage.toLowerCase().includes("purchase more credits") ||
        errorMessage.toLowerCase().includes("upgrade your plan")
      ) {
        toast.error(
          "Vapi wallet balance is 0. Please purchase more credits or upgrade your plan to start calls.",
        );
      } else if (
        errorMessage.toLowerCase().includes("bad request") ||
        errorMessage.toLowerCase().includes("400")
      ) {
        toast.error(
          "Vapi request failed. Please check your configuration and try again.",
        );
      } else {
        toast.error(errorMessage);
      }

      cleanupVapi();
    });

    try {
      vapi.start({
        name: "Medical Doctor Voice Agent",
        firstMessage: `Hi! I'm ${selectedDoctor.name} from PearlDesk. How can I assist you today?`,
        // IMPORTANT: this list decides which messages reach the browser.
        // "transcript" keeps your live transcript working, "tool-calls" lets
        // the agent control the tooth chart, the details form and the calendar.
        clientMessages: ["transcript", "tool-calls"],
        transcriber: { provider: "assembly-ai", language: "en" },
        voice: {
          provider: "playht",
          voiceId: selectedDoctor?.voiceId,
        },
        model: {
          provider: "openai",
          model: "gpt-4",
          messages: [
            {
              role: "system",
              content: `${selectedDoctor.agentPrompt}\n\n${DENTAL_RULES}\n\n${TOOTH_AGENT_PROMPT}\n\n${BOOKING_AGENT_PROMPT}`,
            },
          ],
          tools: [...TOOTH_TOOLS, ...BOOKING_TOOLS] as never,
        },
      } as never);
    } catch (error: any) {
      console.error("Vapi start error:", error);
      const msg =
        error?.message ||
        error?.error?.message ||
        "Failed to start the voice agent.";
      toast.error(String(msg));
      cleanupVapi();
    }
  };

  const toggleMute = () => {
    const vapi = vapiRef.current;
    if (!vapi) return;
    const next = !muted;
    try {
      vapi.setMuted?.(next);
      setMuted(next);
    } catch (err) {
      console.warn("Mute error:", err);
    }
  };

  const generateReport = async () => {
    try {
      const response = await axios.post("/api/medical-report", {
        messages,
        sessionDetail,
        sessionId,
        // { "26": ["toothache", ...] } keyed by FDI tooth number
        teethProblems: teeth.selection,
        teethSummary: teeth.summary,
        // Patient contact details (typed or spoken) and the chosen slot
        contact: booking.contact
          ? { phone: booking.contact.phone, locality: booking.contact.locality }
          : null,
        appointment: booking.appointment
          ? {
              startsAt: booking.appointment.startsAt.toISOString(),
              date: booking.appointment.dateLabel,
              time: booking.appointment.timeLabel,
            }
          : null,
      });
      return response.data;
    } catch (error) {
      console.error("Generate report error:", error);
      toast.error("Failed to generate medical report.");
      throw error;
    }
  };

  const endCall = async () => {
    setEnding(true);
    try {
      cleanupVapi();
      await generateReport();
      toast.success("Medical report generated successfully.");
      router.replace("/dashboard");
    } catch (error) {
      console.error("End call error:", error);
      toast.error("Failed to end call or generate report.");
    } finally {
      setEnding(false);
    }
  };

  useEffect(() => {
    fetchSessionDetails();
    return () => cleanupVapi();
  }, [fetchSessionDetails, cleanupVapi]);

  // If the patient marked teeth before the call, tell the agent once it connects
  useEffect(() => {
    if (callStarted && Object.keys(teeth.selection).length > 0) {
      sendContext(
        `[UI] Before the call the patient already marked: ${teeth.summary}.`,
        false,
      );
    }
    // Only when the call starts, not on every tap
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [callStarted]);

  // When the agent opens the chart, bring it into view
  useEffect(() => {
    if (teeth.chartOpen) {
      chartRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [teeth.chartOpen]);

  // Same for the details form and the calendar
  useEffect(() => {
    if (booking.contactOpen || booking.calendarOpen) {
      bookingRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [booking.contactOpen, booking.calendarOpen]);

  // Call timer
  useEffect(() => {
    if (!callStarted) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [callStarted]);

  // Keep the transcript scrolled to the newest line
  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, liveTranscript]);

  const doctor = sessionDetail?.selectedDoctor;
  const speaker = (role: string) =>
    role === "assistant" ? (doctor?.name ?? "Dentist") : "You";
  const doctorSpeaking = callStarted && currentRole === "assistant";

  const statusLabel = connecting
    ? "Connecting..."
    : callStarted
      ? "Connected"
      : "Not connected";

  return (
    <div className="relative mx-auto mt-6 w-full max-w-5xl overflow-hidden rounded-2xl border border-neutral-200 bg-white/60 p-5 shadow-xl shadow-neutral-900/5 backdrop-blur-sm md:mt-10 md:p-7 dark:border-neutral-800 dark:bg-neutral-900/60 dark:shadow-black/30">
      {/* Accent line + glow, same as the rest of the app */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 mx-auto h-px w-40 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-40 w-96 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
      />

      <div className="relative space-y-6">
        {/* Status bar */}
        <div className="flex items-center justify-between">
          <p
            role="status"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-600 dark:border-neutral-800 dark:text-neutral-400"
          >
            <span className="relative flex size-2">
              {callStarted && (
                <span className="absolute inline-flex size-full rounded-full bg-green-500 opacity-60 motion-safe:animate-ping" />
              )}
              <span
                className={cn(
                  "relative inline-flex size-2 rounded-full",
                  callStarted
                    ? "bg-green-500"
                    : connecting
                      ? "bg-amber-500"
                      : "bg-neutral-400",
                )}
              />
            </span>
            {statusLabel}
          </p>
          <span
            className="font-mono text-sm tabular-nums text-neutral-500"
            aria-label="Call duration"
          >
            {formatTime(seconds)}
          </span>
        </div>

        {isLoading ? (
          <div
            className="flex flex-col items-center gap-3 py-16 text-sm text-neutral-500"
            aria-busy="true"
          >
            <Loader2
              className="size-6 animate-spin text-blue-500"
              aria-hidden
            />
            Loading session details...
          </div>
        ) : sessionDetail && doctor ? (
          <>
            {/* Doctor */}
            <div className="flex flex-col items-center space-y-3 text-center">
              <div className="relative">
                {doctorSpeaking && (
                  <span
                    aria-hidden
                    className="absolute -inset-2 rounded-full bg-blue-500/20 motion-safe:animate-pulse"
                  />
                )}
                <Image
                  src={doctor.image}
                  alt={`Portrait of ${doctor.name}`}
                  width={120}
                  height={120}
                  className={cn(
                    "relative size-28 rounded-full object-cover object-top shadow-md ring-4 transition-all duration-300",
                    doctorSpeaking ? "ring-blue-500" : "ring-blue-500/20",
                  )}
                />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-slate-700 dark:text-slate-200">
                  {doctor.name}
                </h1>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {doctor.specialist}
                </p>
              </div>
            </div>

            {/* Transcript */}
            <div
              className="h-64 space-y-3 overflow-y-auto rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-950/40"
              aria-live="polite"
              aria-label="Conversation transcript"
            >
              {messages.length === 0 && !liveTranscript && (
                <p className="flex h-full items-center justify-center text-center text-sm text-neutral-500">
                  {callStarted
                    ? "Listening... go ahead and speak."
                    : "Press Start Call and describe your dental concern out loud."}
                </p>
              )}

              {messages.map((msg, index) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={index}
                    className={cn(
                      "flex flex-col",
                      isUser ? "items-end" : "items-start",
                    )}
                  >
                    <span className="mb-0.5 text-[11px] text-neutral-500">
                      {speaker(msg.role)}
                    </span>
                    <p
                      className={cn(
                        "max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed",
                        isUser
                          ? "rounded-br-sm bg-blue-500 text-white"
                          : "rounded-bl-sm border border-neutral-200 bg-white text-slate-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-slate-200",
                      )}
                    >
                      {msg.text}
                    </p>
                  </div>
                );
              })}

              {liveTranscript && (
                <div
                  className={cn(
                    "flex flex-col opacity-70",
                    currentRole === "user" ? "items-end" : "items-start",
                  )}
                >
                  <span className="mb-0.5 text-[11px] text-neutral-500">
                    {speaker(currentRole ?? "assistant")}
                  </span>
                  <p
                    className={cn(
                      "max-w-[85%] rounded-2xl px-3.5 py-2 text-sm italic leading-relaxed",
                      currentRole === "user"
                        ? "rounded-br-sm bg-blue-500/80 text-white"
                        : "rounded-bl-sm border border-neutral-200 bg-white text-slate-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-slate-200",
                    )}
                  >
                    {liveTranscript}
                  </p>
                </div>
              )}
              <div ref={transcriptEndRef} />
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-3">
              {callStarted && (
                <Button
                  variant="outline"
                  size="lg"
                  onClick={toggleMute}
                  disabled={ending}
                  aria-pressed={muted}
                  aria-label={muted ? "Unmute microphone" : "Mute microphone"}
                  className="gap-2"
                >
                  {muted ? (
                    <MicOff className="size-4" aria-hidden />
                  ) : (
                    <Mic className="size-4" aria-hidden />
                  )}
                  {muted ? "Unmute" : "Mute"}
                </Button>
              )}

              {!callStarted ? (
                <Button
                  size="lg"
                  className="min-w-40 gap-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2"
                  onClick={startCall}
                  disabled={connecting || ending}
                >
                  {connecting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden />
                      Connecting...
                    </>
                  ) : (
                    <>
                      <Phone className="size-4" aria-hidden />
                      Start Call
                    </>
                  )}
                </Button>
              ) : (
                <Button
                  variant="destructive"
                  size="lg"
                  className="min-w-40 gap-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                  onClick={endCall}
                  disabled={ending}
                >
                  {ending ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden />
                      Generating report...
                    </>
                  ) : (
                    <>
                      <PhoneOff className="size-4" aria-hidden />
                      End Call
                    </>
                  )}
                </Button>
              )}
            </div>

            {/* Teeth the agent has recorded so far (shown while the chart is closed) */}
            {!teeth.chartOpen && Object.keys(teeth.selection).length > 0 && (
              <p className="rounded-xl border border-blue-500/20 bg-blue-500/5 px-4 py-3 text-center text-sm text-slate-600 dark:text-slate-300">
                <span className="font-semibold">Noted:</span> {teeth.summary}
              </p>
            )}

            {/* Tooth chart: opened by the agent when the patient reports tooth pain */}
            {teeth.chartOpen && (
              <div
                ref={chartRef}
                className="rounded-2xl border border-blue-500/30 bg-blue-500/5 p-4 pt-6 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 dark:border-blue-500/30"
              >
                <div className="relative mb-4 text-center">
                  <h2 className="text-lg font-bold tracking-tight text-slate-700 dark:text-slate-200">
                    Tap the tooth that bothers you
                  </h2>
                  <p className="text-sm text-neutral-500">
                    The doctor will see your choice and continue from there.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      teeth.setChartOpen(false);
                      teeth.setActiveTooth(null);
                    }}
                    aria-label="Close tooth chart"
                    className="absolute -top-2 right-0 rounded-full p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800"
                  >
                    ✕
                  </button>
                </div>
                <ToothSelector
                  value={teeth.selection}
                  onChange={handleTeethChange}
                  dentition={teeth.dentition}
                  onDentitionChange={teeth.setDentition}
                  numbering={teeth.numbering}
                  onNumberingChange={teeth.setNumbering}
                  activeTooth={teeth.activeTooth}
                  onActiveToothChange={handleActiveToothChange}
                  highlight={teeth.highlight}
                />
              </div>
            )}

            {/* Typed details: only appears if the agent asked and the patient agreed to type */}
            {(booking.contactOpen || booking.calendarOpen) && (
              <div ref={bookingRef} className="space-y-4">
                {booking.contactOpen && (
                  <ContactInputs
                    initial={booking.contact}
                    onSubmit={booking.submitContact}
                    onClose={booking.closeContact}
                  />
                )}
                {booking.calendarOpen && (
                  <AppointmentPicker
                    initial={booking.appointment}
                    onConfirm={booking.confirmAppointment}
                    onClose={booking.closeCalendar}
                  />
                )}
              </div>
            )}

            {/* What has been recorded so far */}
            {booking.contact && !booking.contactOpen && (
              <div className="flex flex-col items-start justify-between gap-2 rounded-xl border border-blue-500/20 bg-blue-500/5 px-4 py-3 text-sm text-slate-600 sm:flex-row sm:items-center dark:text-slate-300">
                <p>
                  <span className="font-semibold">Contact:</span>{" "}
                  {[booking.contact.phone, booking.contact.locality]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                <Button variant="ghost" size="sm" onClick={booking.openContact}>
                  Edit
                </Button>
              </div>
            )}
            {booking.appointment && !booking.calendarOpen && (
              <AppointmentSummary
                appointment={booking.appointment}
                title={`Dental appointment with ${doctor.name}`}
                onChange={booking.openCalendar}
              />
            )}
          </>
        ) : (
          <div className="py-16 text-center text-sm text-neutral-500">
            No session data found.
          </div>
        )}

        {/* Footer */}
        <div className="space-y-2">
          <p className="flex items-start justify-center gap-2 text-center text-xs leading-relaxed text-neutral-500">
            <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
            <span>
              General guidance only, not a medical diagnosis. In an emergency,
              call your local emergency number.
            </span>
          </p>
          <p className="text-center text-[11px] text-neutral-400">
            Session ID: {sessionId}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MedicalVoiceAgent;
