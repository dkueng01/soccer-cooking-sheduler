import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(_: Request, { params }: { params: { teamCode: string } }) {
  const res = await pool.query(
    "SELECT name FROM members WHERE team_code = $1 ORDER BY name",
    [params.teamCode]
  );
  return NextResponse.json(res.rows.map((r) => r.name));
}

export async function POST(req: Request, { params }: { params: { teamCode: string } }) {
  const { name } = await req.json();

  const result = await pool.query(
    `INSERT INTO members (team_code, name)
     VALUES ($1, $2)
     RETURNING *`,
    [params.teamCode, name]
  );

  return NextResponse.json(result.rows[0]);
}

export async function DELETE(req: Request, { params }: { params: { teamCode: string } }) {
    const { name } = await req.json();

    const result: any = await pool.query(
        "DELETE FROM members WHERE team_code = $1 AND name = $2",
        [params.teamCode, name]
    );

    return NextResponse.json({ success: result.rowCount > 0 });
}
