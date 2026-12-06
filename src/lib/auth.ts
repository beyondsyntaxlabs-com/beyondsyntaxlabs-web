import crypto from "crypto";
import { cookies } from "next/headers";

export type StudioRole = "ADMIN" | "AUTHOR" | "CONTRIBUTOR";

export type Permission =
  | "article:create"
  | "article:edit_any"
  | "article:edit_own"
  | "article:publish"
  | "article:delete";

export interface StudioUser {
  id: string;
  email: string;
  name: string;
  role: StudioRole;
  permissions: Permission[];
}

interface ConfiguredUser {
  id: string;
  email: string;
  name: string;
  password: string;
  role: StudioRole;
  permissions?: Permission[];
}

interface SessionPayload {
  user: StudioUser;
  exp: number;
}

export const SESSION_COOKIE_NAME = "bsl_studio_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export const ROLE_PERMISSIONS: Record<StudioRole, Permission[]> = {
  ADMIN: [
    "article:create",
    "article:edit_any",
    "article:edit_own",
    "article:publish",
    "article:delete",
  ],
  AUTHOR: ["article:create", "article:edit_own", "article:publish"],
  CONTRIBUTOR: ["article:create", "article:edit_own"],
};

function getSessionSecret(): string {
  const envSecret = process.env.STUDIO_SESSION_SECRET;
  if (envSecret && envSecret.length >= 16) return envSecret;
  if (process.env.NODE_ENV === "production") {
    throw new Error("STUDIO_SESSION_SECRET must be set in production.");
  }
  return "dev-only-beyond-syntax-labs-studio-secret-key-2026";
}

function getConfiguredUsers(): ConfiguredUser[] {
  // 1. JSON array via STUDIO_USERS env var
  if (process.env.STUDIO_USERS) {
    try {
      const parsed = JSON.parse(process.env.STUDIO_USERS) as ConfiguredUser[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch {
      // Fallback below
    }
  }

  // 2. Single admin via STUDIO_ADMIN_EMAIL + STUDIO_ADMIN_PASSWORD
  if (process.env.STUDIO_ADMIN_EMAIL && process.env.STUDIO_ADMIN_PASSWORD) {
    return [
      {
        id: "admin-1",
        email: process.env.STUDIO_ADMIN_EMAIL,
        name: process.env.STUDIO_ADMIN_NAME || "Admin",
        password: process.env.STUDIO_ADMIN_PASSWORD,
        role: "ADMIN",
      },
    ];
  }

  // 3. Safe local development defaults (never active in production)
  if (process.env.NODE_ENV !== "production") {
    return [
      {
        id: "admin-local",
        email: "admin@beyondsyntaxlabs.com",
        name: "Shailendra Yadav",
        password: "admin",
        role: "ADMIN",
      },
      {
        id: "author-local",
        email: "author@beyondsyntaxlabs.com",
        name: "Guest Author",
        password: "author",
        role: "CONTRIBUTOR",
      },
    ];
  }

  return [];
}

function safeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(payloadB64)
    .digest("base64url");
}

export function createSessionToken(user: StudioUser): string {
  const payload: SessionPayload = {
    user,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifySessionToken(token: string | undefined): StudioUser | null {
  if (!token || !token.includes(".")) return null;
  const [payloadB64, sig] = token.split(".");
  if (!payloadB64 || !sig) return null;

  try {
    const expectedSig = signPayload(payloadB64);
    if (!safeCompare(sig, expectedSig)) return null;

    const decoded = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as SessionPayload;

    if (!decoded?.user || typeof decoded.exp !== "number") return null;
    if (decoded.exp < Math.floor(Date.now() / 1000)) return null;

    return decoded.user;
  } catch {
    return null;
  }
}

export function authenticateCredentials(
  email: string,
  password: string
): StudioUser | null {
  const normalized = email.trim().toLowerCase();
  const users = getConfiguredUsers();

  const match = users.find((u) => u.email.toLowerCase() === normalized);
  if (!match) return null;
  if (!safeCompare(password, match.password)) return null;

  const permissions =
    match.permissions && match.permissions.length > 0
      ? match.permissions
      : ROLE_PERMISSIONS[match.role];

  return {
    id: match.id,
    email: match.email,
    name: match.name,
    role: match.role,
    permissions,
  };
}

export async function getStudioSession(): Promise<StudioUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function hasPermission(
  user: StudioUser | null,
  permission: Permission
): boolean {
  if (!user) return false;
  return user.permissions.includes(permission);
}

export function canEditArticle(
  user: StudioUser | null,
  authorId: string
): boolean {
  if (!user) return false;
  if (user.permissions.includes("article:edit_any")) return true;
  if (user.permissions.includes("article:edit_own") && user.id === authorId) {
    return true;
  }
  return false;
}
