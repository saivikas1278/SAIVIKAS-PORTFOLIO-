import { NextResponse } from "next/server";
import { personalData } from "@/utils/data/personal-data";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      name: personalData.name,
      designation: personalData.designation,
      github: personalData.github,
      linkedIn: personalData.linkedIn,
    },
    { status: 200 }
  );
}
