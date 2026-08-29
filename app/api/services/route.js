import { NextResponse } from "next/server";
import { getServicesFromWP } from "@/lib/wordpress";

export async function GET() {
  try {
    const services = await getServicesFromWP();
    return NextResponse.json({
      success: true,
      data: services,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message, data: null },
      { status: 500 }
    );
  }
}
