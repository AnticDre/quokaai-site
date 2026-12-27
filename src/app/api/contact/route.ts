import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import fs from "fs";
import path from "path";
import {
  ContactMessage,
  MOST_BODY_BYTES,
  RateLimit,
  bearerTokenIn,
  contactMessageFrom,
  isAdminToken,
  onOneLine,
} from "@/lib/contact";

const DATA_DIR = path.join(process.cwd(), "data");
const SUBMISSIONS_FILE = path.join(DATA_DIR, "submissions.json");
const MOST_SUBMISSIONS_KEPT = 5000;
const TEN_MINUTES = 10 * 60 * 1000;

const submissionsFromOneCaller = new RateLimit(5, TEN_MINUTES);

interface Submission extends ContactMessage {
  id: string;
  timestamp: string;
  read: boolean;
}

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(SUBMISSIONS_FILE)) {
    fs.writeFileSync(SUBMISSIONS_FILE, "[]");
  }
}

function getSubmissions(): Submission[] {
  ensureDataDir();
  const raw = fs.readFileSync(SUBMISSIONS_FILE, "utf-8");
  return JSON.parse(raw);
}

function saveSubmissions(submissions: Submission[]) {
  ensureDataDir();
  fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(submissions, null, 2));
}

function callerOf(req: NextRequest): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
}

async function jsonBodyOf(req: NextRequest): Promise<unknown> {
  const text = await req.text();
  if (Buffer.byteLength(text) > MOST_BODY_BYTES) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export async function POST(req: NextRequest) {
  if (Number(req.headers.get("content-length") ?? 0) > MOST_BODY_BYTES) {
    return NextResponse.json({ error: "Message too large" }, { status: 413 });
  }
  if (!submissionsFromOneCaller.allows(callerOf(req), Date.now())) {
    return NextResponse.json({ error: "Too many messages. Try again later." }, { status: 429 });
  }

  try {
    const message = contactMessageFrom(await jsonBodyOf(req));
    if (!message) {
      return NextResponse.json({ error: "Missing or invalid fields" }, { status: 400 });
    }

    const submissions = getSubmissions();
    if (submissions.length >= MOST_SUBMISSIONS_KEPT) {
      return NextResponse.json({ error: "Not accepting messages right now" }, { status: 503 });
    }

    const submission: Submission = {
      id: randomUUID(),
      ...message,
      timestamp: new Date().toISOString(),
      read: false,
    };
    submissions.push(submission);
    saveSubmissions(submissions);

    console.log(
      `[QuokaAI] New contact submission from ${onOneLine(message.name)} <${onOneLine(message.email)}>`,
    );

    return NextResponse.json({ success: true, id: submission.id });
  } catch {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

// Review submissions. The caller sends `Authorization: Bearer <ADMIN_TOKEN>`.
// With no ADMIN_TOKEN set in the environment, nobody is let in.
export async function GET(req: NextRequest) {
  const presented = bearerTokenIn(req.headers.get("authorization"));
  if (!isAdminToken(presented, process.env.ADMIN_TOKEN)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json(getSubmissions(), { headers: { "Cache-Control": "no-store" } });
}
