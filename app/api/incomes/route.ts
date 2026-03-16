import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const userId = searchParams.get("userId");

        if (!userId) {
            return NextResponse.json({ message: "User ID is required" }, { status: 400 });
        }

        const UserID = parseInt(userId);

        const incomes = await prisma.incomes.findMany({
            where: { UserID },
            include: {
                categories: true,
            },
            orderBy: {
                IncomeDate: "desc",
            },
        });

        const formattedIncomes = incomes.map((income) => ({
            id: income.IncomeID,
            description: income.IncomeDetail || "N/A",
            amount: income.Amount,
            date: income.IncomeDate,
            category: income.categories?.CategoryName || "Uncategorized",
            categoryId: income.CategoryID,
        }));

        return NextResponse.json({ incomes: formattedIncomes }, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { message: "Error fetching incomes", error: String(error) },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { UserID, Amount, IncomeDate, IncomeDetail, CategoryID } = body;

        if (!UserID || !Amount || !IncomeDate) {
            return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
        }

        let actualPeopleId = body.PeopleID;
        if (!actualPeopleId) {
            const firstPerson = await prisma.peoples.findFirst({ where: { UserID } });
            if (firstPerson) {
                actualPeopleId = firstPerson.PeopleID;
            } else {
                const newPerson = await prisma.peoples.create({
                    data: {
                        PeopleName: "Default Self",
                        Email: "self@expense.com",
                        MobileNo: "0000000000",
                        Password: "123",
                        UserID,
                        IsActive: true
                    }
                });
                actualPeopleId = newPerson.PeopleID;
            }
        }

        const income = await prisma.incomes.create({
            data: {
                UserID,
                Amount,
                IncomeDate: new Date(IncomeDate),
                IncomeDetail,
                CategoryID: CategoryID ? parseInt(CategoryID) : null,
                PeopleID: actualPeopleId,
            }
        });

        return NextResponse.json({ message: "Income created successfully", income }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ message: "Error creating income", error: String(error) }, { status: 500 });
    }
}

export async function PUT(req: Request) {
    try {
        const body = await req.json();
        const { IncomeID, Amount, IncomeDate, IncomeDetail, CategoryID, UserID } = body;

        if (!IncomeID) {
            return NextResponse.json({ message: "IncomeID is required" }, { status: 400 });
        }

        // Verify ownership
        const existing = await prisma.incomes.findFirst({ where: { IncomeID, UserID } });
        if (!existing) {
            return NextResponse.json({ message: "Income not found or unauthorized" }, { status: 404 });
        }

        const income = await prisma.incomes.update({
            where: { IncomeID },
            data: {
                Amount,
                IncomeDate: new Date(IncomeDate),
                IncomeDetail,
                CategoryID: CategoryID ? parseInt(CategoryID) : null,
            }
        });

        return NextResponse.json({ message: "Income updated successfully", income }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: "Error updating income", error: String(error) }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const incomeId = searchParams.get("id");
        const userId = searchParams.get("userId");

        if (!incomeId || !userId) {
            return NextResponse.json({ message: "ID and UserID required" }, { status: 400 });
        }

        const existing = await prisma.incomes.findFirst({ where: { IncomeID: parseInt(incomeId), UserID: parseInt(userId) } });
        if (!existing) {
            return NextResponse.json({ message: "Income not found or unauthorized" }, { status: 404 });
        }

        await prisma.incomes.delete({
            where: { IncomeID: parseInt(incomeId) }
        });

        return NextResponse.json({ message: "Income deleted successfully" }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: "Error deleting income", error: String(error) }, { status: 500 });
    }
}
