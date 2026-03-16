import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { EmailAddress, Password } = await req.json();

    // Find user by email
    const user = await prisma.users.findFirst({
      where: { EmailAddress },
    });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    // Check password
    if (user.Password !== Password) {
      return NextResponse.json(
        { message: "Incorrect password" },
        { status: 401 },
      );
    }

    return NextResponse.json(
      { message: "Login Successful", user },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Login Error", error },
      { status: 500 },
    );
  }
}
