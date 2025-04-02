import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(_: Request, { params }: { params: { teamCode: string } }) {
  const res = await pool.query(
    "SELECT id, match_date, match_time, cooks FROM assignments WHERE team_code = $1 ORDER BY match_date",
    [params.teamCode]
  );
  return NextResponse.json(res.rows);
}

export async function POST(req: Request, { params }: { params: { teamCode: string } }) {
  const { match_date, match_time, cooks } = await req.json();

  const result = await pool.query(
    `INSERT INTO assignments (team_code, match_date, match_time, cooks)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [params.teamCode, match_date, match_time, cooks]
  );

  return NextResponse.json(result.rows[0]);
}

export async function DELETE(req: Request, { params }: { params: { teamCode: string } }) {
    const { id } = await req.json();

    const result: any = await pool.query(
        "DELETE FROM assignments WHERE id = $1 AND team_code = $2",
        [id, params.teamCode]
    );

    return NextResponse.json({ success: result.rowCount > 0 });
}