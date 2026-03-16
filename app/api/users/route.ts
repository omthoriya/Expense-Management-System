import React from "react";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
export async function GET() {
  try {
    const users = await prisma.users.findMany();

    return NextResponse.json(users);
  } catch (error) {
    return NextResponse.json(
      {
        message: "Error fetching users",
        error,
      },
      { status: 500 }
    );
  }
}
