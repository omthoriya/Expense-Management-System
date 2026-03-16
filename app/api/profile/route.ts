import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const userId = searchParams.get("userId");

        if (!userId) {
            return NextResponse.json({ message: "User ID is required" }, { status: 400 });
        }

        const user = await prisma.users.findUnique({
            where: { UserID: parseInt(userId) },
            select: {
                UserID: true,
                UserName: true,
                EmailAddress: true,
                MobileNo: true,
                Role: true,
                Created: true
                // Do not return password here
            }
        });

        if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        return NextResponse.json({ user }, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { message: "Error fetching user profile", error: String(error) },
            { status: 500 }
        );
    }
}

export async function PUT(req: Request) {
    try {
        const body = await req.json();
        const { UserID, UserName, EmailAddress, MobileNo, Password, NewPassword } = body;

        if (!UserID) {
            return NextResponse.json({ message: "UserID is required" }, { status: 400 });
        }

        const existingUser = await prisma.users.findUnique({
            where: { UserID: parseInt(UserID) }
        });

        if (!existingUser) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        const dataToUpdate: any = {
            UserName,
            EmailAddress,
            MobileNo,
        };

        // If they want to change the password, verify old password
        if (Password && NewPassword) {
            if (existingUser.Password !== Password) {
                return NextResponse.json({ message: "Incorrect current password" }, { status: 401 });
            }
            dataToUpdate.Password = NewPassword;
        }

        const updatedUser = await prisma.users.update({
            where: { UserID: parseInt(UserID) },
            data: dataToUpdate,
            select: {
                UserID: true,
                UserName: true,
                EmailAddress: true,
                MobileNo: true,
                Role: true,
            }
        });

        return NextResponse.json({ message: "Profile updated successfully", user: updatedUser }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: "Error updating profile", error: String(error) }, { status: 500 });
    }
}
