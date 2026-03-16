import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const users = await prisma.users.findMany({
      select: {
        UserID: true,
        UserName: true,
        EmailAddress: true,
        MobileNo: true,
        Role: true,
        Created: true,
      },
      orderBy: {
        Created: 'desc'
      }
    });

    const totalUsers = users.length;
    const adminUsers = users.filter(u => u.Role === 'Admin').length;
    const activeUsers = totalUsers; 

    return NextResponse.json({
      stats: {
          total: totalUsers,
          active: activeUsers,
          admins: adminUsers
      },
      users
    }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Error fetching users", error: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { UserName, EmailAddress, MobileNo, Password, Role } = body;

        if (!UserName || !EmailAddress || !Password) {
            return NextResponse.json({ message: "Name, email, and password are required" }, { status: 400 });
        }

        const existingUser = await prisma.users.findFirst({
            where: { EmailAddress }
        });

        if (existingUser) {
            return NextResponse.json({ message: "Email already registered" }, { status: 400 });
        }

        const user = await prisma.users.create({
            data: {
                UserName,
                EmailAddress,
                MobileNo: MobileNo || "",
                Password, 
                Role: Role || "User"
            }
        });

        return NextResponse.json({ message: "User created successfully", user }, { status: 201 });
    } catch (error) {
        return NextResponse.json(
            { message: "Error creating user", error: String(error) },
            { status: 500 }
        );
    }
}

export async function PUT(req: Request) {
    try {
        const body = await req.json();
        const { UserID, UserName, EmailAddress, MobileNo, Password, Role } = body;

        if (!UserID || !UserName || !EmailAddress) {
            return NextResponse.json({ message: "ID, Name, and email are required" }, { status: 400 });
        }

        const dataToUpdate: any = {
            UserName,
            EmailAddress,
            MobileNo: MobileNo || "",
            Role: Role || "User"
        };
        
        if (Password) {
            dataToUpdate.Password = Password;
        }

        const user = await prisma.users.update({
            where: { UserID: parseInt(UserID) },
            data: dataToUpdate
        });

        return NextResponse.json({ message: "User updated successfully", user }, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { message: "Error updating user", error: String(error) },
            { status: 500 }
        );
    }
}

export async function DELETE(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");

        if (!id) {
            return NextResponse.json({ message: "User ID is required" }, { status: 400 });
        }

        await prisma.users.delete({
            where: { UserID: parseInt(id) }
        });

        return NextResponse.json({ message: "User deleted successfully" }, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { message: "Error deleting user", error: String(error) },
            { status: 500 }
        );
    }
}
