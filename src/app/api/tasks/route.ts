import { todayKey } from "@/lib/utils";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

export async function GET(req: NextRequest) {
  const userId = req.nextUrl.searchParams.get("userId");
  if (!userId)
    return NextResponse.json({ error: "Missing User ID" }, { status: 400 });

  const todayStr = todayKey();

  await supabase
    .from("tasks")
    .update({ status: "failed" })
    .eq("user_id", userId)
    .eq("status", "pending")
    .lt("day_key", todayStr);

  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: true });

  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });

  const grouped: Record<string, any[]> = {};
  for (const task of data ?? []) {
    if (!grouped[task.day_key]) grouped[task.day_key] = [];
    grouped[task.day_key].push({
      id: task.id,
      text: task.text,
      status: task.status,
    });
  }

  return NextResponse.json({ data: grouped });
}

export async function POST(req: NextRequest) {
  const { userId, dayKey, task } = await req.json();

  const { error } = await supabase.from("tasks").insert({
    id: task.id,
    user_id: userId,
    day_key: dayKey,
    text: task.text,
    status: task.status,
  });

  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ success: true });
}

export async function PATCH(req: NextRequest) {
  const { id, updates } = await req.json();
  const { error } = await supabase.from("tasks").update(updates).eq("id", id);

  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ success: true });
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();
  const { error } = await supabase.from("tasks").delete().eq("id", id);

  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ success: true });
}
