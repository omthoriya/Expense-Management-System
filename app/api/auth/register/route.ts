import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { UserName, EmailAddress, Password, MobileNo } = body;

    // ✅ check existing email
    const existingUser = await prisma.users.findFirst({
      where: { EmailAddress },
    });

    if (existingUser) {
      return NextResponse.json(
        { message: "Email already registered!" },
        { status: 400 }
      );
    }

    // ✅ create new user
    const newUser = await prisma.users.create({
      data: {
        UserName,
        EmailAddress,
        Password,
        MobileNo,
        Role: "User",
      },
    });

    return NextResponse.json(
      { message: "User Registered Successfully ✅", newUser },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Register Error", error },
      { status: 500 }
    );
  }
}
