import { NextResponse } from "next/server";
import { getServiceSupabase } from "@/lib/supabase/admin";
import { z } from "zod";

const postSchema = z.object({
  displayName: z.string().min(2).max(80),
  content: z.string().min(2).max(800),
});

export async function GET() {
  const sb = getServiceSupabase();
  if (!sb) {
    return NextResponse.json({ comments: [] });
  }

  const { data, error } = await sb
    .from("comments")
    .select("id,display_name,content,created_at")
    .order("created_at", { ascending: false })
    .limit(80);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ comments: data ?? [] });
}

export async function POST(req: Request) {
  const json = await req.json().catch(() => null);
  const parsed = postSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Mensaje inválido" }, { status: 400 });
  }

  const sb = getServiceSupabase();
  if (!sb) {
    return NextResponse.json({ error: "Servicio no disponible" }, { status: 503 });
  }

  const { data, error } = await sb
    .from("comments")
    .insert({
      display_name: parsed.data.displayName.trim(),
      content: parsed.data.content.trim(),
      user_id: null,
    })
    .select("id,display_name,content,created_at")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ comment: data });
}
