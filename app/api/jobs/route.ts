import { NextResponse } from "next/server";
import { fetchPublishedJobs } from "@/lib/recruitment-api";

export const dynamic = 'force-dynamic';

export async function GET() {
  const jobs = await fetchPublishedJobs();
  return NextResponse.json({ success: true, jobs });
}


