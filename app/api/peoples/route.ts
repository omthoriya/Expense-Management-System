import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const userId = searchParams.get("userId");

        if (!userId) {
            return NextResponse.json({ message: "User ID is required" }, { status: 400 });
        }

        const peoples = await prisma.peoples.findMany({
            where: { UserID: parseInt(userId) },
            orderBy: { PeopleName: "asc" },
        });

        // Ensure default self exists
        if (peoples.length === 0) {
            const newPerson = await prisma.peoples.create({
                data: {
                    PeopleName: "Default Self",
                    Email: "self@expense.com",
                    MobileNo: "0000000000",
                    Password: "123",
                    UserID: parseInt(userId),
                    IsActive: true
                }
            });
            return NextResponse.json({ peoples: [newPerson] }, { status: 200 });
        }

        return NextResponse.json({ peoples }, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { message: "Error fetching peoples", error: String(error) },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { UserID, PeopleName, Email, MobileNo, IsActive, Description, PeopleCode, Password } = body;

        if (!UserID || !PeopleName || !Email || !MobileNo) {
            return NextResponse.json({ message: "User ID, Name, Email, and Mobile No are required" }, { status: 400 });
        }

        const person = await prisma.peoples.create({
            data: {
                UserID: parseInt(UserID),
                PeopleName,
                Email,
                MobileNo,
                PeopleCode: PeopleCode || null,
                Password: Password || "123", // Default password if empty
                Description: Description || null,
                IsActive: IsActive !== undefined ? !!IsActive : true,
            }
        });

        return NextResponse.json({ message: "Person created successfully", person }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ message: "Error creating person", error: String(error) }, { status: 500 });
    }
}

export async function PUT(req: Request) {
    try {
        const body = await req.json();
        const { PeopleID, UserID, PeopleName, Email, MobileNo, IsActive, Description, PeopleCode, Password } = body;

        if (!PeopleID) {
            return NextResponse.json({ message: "PeopleID is required" }, { status: 400 });
        }

        const existing = await prisma.peoples.findFirst({ where: { PeopleID, UserID } });
        if (!existing) {
            return NextResponse.json({ message: "Person not found or unauthorized" }, { status: 404 });
        }

        const person = await prisma.peoples.update({
            where: { PeopleID },
            data: {
                PeopleName,
                Email,
                MobileNo,
                PeopleCode: PeopleCode || null,
                Password: Password || existing.Password, // Don't wipe if empty
                Description: Description || null,
                IsActive: IsActive !== undefined ? !!IsActive : true,
            }
        });

        return NextResponse.json({ message: "Person updated successfully", person }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: "Error updating person", error: String(error) }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const peopleId = searchParams.get("id");
        const userId = searchParams.get("userId");

        if (!peopleId || !userId) {
            return NextResponse.json({ message: "ID and UserID required" }, { status: 400 });
        }

        const existing = await prisma.peoples.findFirst({ where: { PeopleID: parseInt(peopleId), UserID: parseInt(userId) } });
        if (!existing) {
            return NextResponse.json({ message: "Person not found or unauthorized" }, { status: 404 });
        }

        await prisma.peoples.delete({
            where: { PeopleID: parseInt(peopleId) }
        });

        return NextResponse.json({ message: "Person deleted successfully" }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: "Cannot delete person in use, or database error.", error: String(error) }, { status: 500 });
    }
}
