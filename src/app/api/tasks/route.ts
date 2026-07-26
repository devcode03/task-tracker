import { auth } from "@/auth";
import { todayKey } from "@/lib/utils";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = req.nextUrl.searchParams.get("userId");
  if (!userId)
    return NextResponse.json({ error: "Missing UserId" }, { status: 400 });

  if (session.user.id !== userId)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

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
  const session = await auth();
  if (!session?.user?.id)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { userId, dayKey, task } = await req.json();

  if (session.user.id !== userId)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const text = typeof task?.text === "string" ? task.text.trim() : "";
  if (!text)
    return NextResponse.json(
      { error: "Task text is required" },
      { status: 400 },
    );
  if (text.length > 500)
    return NextResponse.json(
      { error: "Task text must be 500 characters or fewer" },
      { status: 400 },
    );

  const allowedStatuses = ["pending", "completed", "failed"];
  if (!allowedStatuses.includes(task?.status))
    return NextResponse.json({ error: "Invalid task status" }, { status: 400 });

  const { error } = await supabase.from("tasks").insert({
    id: task.id,
    user_id: userId,
    day_key: dayKey,
    text,
    status: task.status,
  });

  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ success: true });
}

export async function PATCH(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id, updates } = await req.json();

  if (!id)
    return NextResponse.json({ error: "Missing task id" }, { status: 400 });

  const allowedStatuses = ["pending", "completed", "failed"];
  const fields: Record<string, unknown> = {};

  if (updates?.status !== undefined) {
    if (!allowedStatuses.includes(updates.status))
      return NextResponse.json(
        { error: "Invalid task status" },
        { status: 400 },
      );
    fields.status = updates.status;
  }

  if (updates?.text !== undefined) {
    const text = typeof updates.text === "string" ? updates.text.trim() : "";
    if (!text)
      return NextResponse.json(
        { error: "Task text is required" },
        { status: 400 },
      );
    if (text.length > 500)
      return NextResponse.json(
        { error: "Task text must be 500 characters or fewer" },
        { status: 400 },
      );
    fields.text = text;
  }

  if (Object.keys(fields).length === 0)
    return NextResponse.json(
      { error: "No valid fields to update" },
      { status: 400 },
    );

  const { error } = await supabase
    .from("tasks")
    .update(fields)
    .eq("id", id)
    .eq("user_id", session.user.id);

  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ success: true });
}

export async function DELETE(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await req.json();
  const { error } = await supabase
    .from("tasks")
    .delete()
    .eq("id", id)
    .eq("user_id", session.user.id);

  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ success: true });
}
