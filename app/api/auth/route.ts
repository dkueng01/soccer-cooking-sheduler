import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { teamCode, password } = await req.json();

  if (!teamCode || !password) {
    return NextResponse.json({ error: "Missing credentials" }, { status: 400 });
  }

  const result = await pool.query(
    "SELECT * FROM teams WHERE team_code = $1 AND password = $2",
    [teamCode, password]
  );

  if (result.rowCount && result.rowCount > 0) {
    return NextResponse.json({ success: true });
  } else {
    return NextResponse.json({ success: false }, { status: 401 });
  }
}
