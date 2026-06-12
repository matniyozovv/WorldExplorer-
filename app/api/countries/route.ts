import { NextResponse } from "next/server";
import { getAllCountries } from "@/lib/api";

export const revalidate = 3600; // Cache for 1 hour

export async function GET() {
  try {
    const countries = await getAllCountries();
    return NextResponse.json(countries);
  } catch (error: any) {
    console.error("Internal API /api/countries failed:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to fetch countries" },
      { status: 500 }
    );
  }
}
