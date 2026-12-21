import { usersTable } from "@/config/schema";

type NewUser = typeof usersTable.$inferInsert;

const PLANS = ["free", "plus", "clinic"];
const ROLES = ["user", "clinic_staff", "admin"];
const STATUSES = ["active", "suspended"];

/** Columns that are safe to send to the browser (no password). */
export const publicUserColumns = {
  id: usersTable.id,
  name: usersTable.name,
  email: usersTable.email,
  phone: usersTable.phone,
  image: usersTable.image,
  credits: usersTable.credits,
  plan: usersTable.plan,
  role: usersTable.role,
  status: usersTable.status,
  clinicId: usersTable.clinicId,
};

export function parseUserInput(body: unknown, mode: "create" | "edit") {
  const b = (body ?? {}) as Record<string, unknown>;
  const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

  const name = text(b.name);
  const email = text(b.email).toLowerCase();
  const phone = text(b.phone);
  const image = text(b.image);
  const password = typeof b.password === "string" ? b.password : "";
  const plan = text(b.plan);
  const role = text(b.role);
  const status = text(b.status);
  const credits = Number(b.credits);
  const clinicId =
    b.clinicId === null || b.clinicId === undefined || b.clinicId === ""
      ? null
      : Number(b.clinicId);

  let error = "";
  if (name.length < 2) error = "Name must be at least 2 characters";
  else if (!/^\S+@\S+\.\S+$/.test(email)) error = "Enter a valid email";
  else if (phone && !/^\+?[\d\s-]{7,15}$/.test(phone))
    error = "Enter a valid phone number";
  else if (image && !/^(https?:\/\/|\/)/.test(image))
    error = "Image must be a URL";
  else if (mode === "create" && !password) error = "Password is required";
  else if (password && password.length < 8)
    error = "Password must be at least 8 characters";
  else if (!PLANS.includes(plan)) error = "Invalid plan";
  else if (!ROLES.includes(role)) error = "Invalid role";
  else if (!STATUSES.includes(status)) error = "Invalid status";
  else if (!Number.isInteger(credits) || credits < 0)
    error = "Credits must be a whole number, 0 or more";
  else if (clinicId !== null && (!Number.isInteger(clinicId) || clinicId < 1))
    error = "Clinic ID must be a positive number";

  if (error) return { error, data: null, password: "" };

  return {
    error: null,
    data: {
      name,
      email,
      phone,
      image: image || null,
      plan: plan as NewUser["plan"],
      role: role as NewUser["role"],
      status: status as NewUser["status"],
      credits,
      clinicId,
    },
    password,
  };
}

/** Reads the database error code (Postgres or MySQL), even when wrapped. */
export function dbErrorCode(err: unknown): string {
  const e = err as {
    code?: string;
    errno?: number;
    cause?: { code?: string; errno?: number };
  };
  return String(e?.cause?.errno ?? e?.errno ?? e?.cause?.code ?? e?.code ?? "");
}