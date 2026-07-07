import { NextResponse } from "next/server";
import { getDashboardData } from "@/lib/stripe";

export const revalidate = 3600;

export async function GET() {
  try {
    const data = await getDashboardData();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Metrics API xatosi:", error);
    return NextResponse.json({ error: "Ma'lumotlarni olishda xatolik" }, { status: 500 });
  }
}
