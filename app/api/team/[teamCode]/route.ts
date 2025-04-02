import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(_: Request, { params }: { params: { teamCode: string } }) {
  const { teamCode } = params;

  const teamRes = await pool.query(
    "SELECT name FROM teams WHERE team_code = $1",
    [teamCode]
  );

  const assignmentRes = await pool.query(
    "SELECT id, match_date, match_time, cooks FROM assignments WHERE team_code = $1 ORDER BY match_date",
    [teamCode]
  );

  return NextResponse.json({
    name: teamRes.rows[0]?.name || teamCode,
    assignments: assignmentRes.rows,
  });
}