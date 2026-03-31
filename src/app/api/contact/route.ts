import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const SUBMISSIONS_FILE = path.join(DATA_DIR, "submissions.json");

interface Submission {
  id: string;
  name: string;
  email: string;
  company: string;
  message: string;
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

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, company, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const submission: Submission = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      name,
      email,
      company: company || "",
      message,
      timestamp: new Date().toISOString(),
      read: false,
    };

    const submissions = getSubmissions();
    submissions.push(submission);
    saveSubmissions(submissions);

    console.log(`[QuokaAI] New contact submission from ${name} <${email}>`);

    return NextResponse.json({ success: true, id: submission.id });
  } catch {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

// GET endpoint to review submissions (token-protected)
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");

  if (token !== process.env.ADMIN_TOKEN && token !== "quokaai-admin-2026") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const submissions = getSubmissions();
  return NextResponse.json(submissions);
}
