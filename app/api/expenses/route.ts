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

        const expenses = await prisma.expenses.findMany({
            where: { UserID },
            include: {
                categories: true,
            },
            orderBy: {
                ExpenseDate: "desc",
            },
        });

        const formattedExpenses = expenses.map((expense) => ({
            id: expense.ExpenseID,
            description: expense.ExpenseDetail || "N/A",
            amount: expense.Amount,
            date: expense.ExpenseDate,
            category: expense.categories?.CategoryName || "Uncategorized",
            categoryId: expense.CategoryID,
        }));

        return NextResponse.json({ expenses: formattedExpenses }, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { message: "Error fetching expenses", error: String(error) },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { UserID, Amount, ExpenseDate, ExpenseDetail, CategoryID } = body;

        if (!UserID || !Amount || !ExpenseDate) {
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

        const expense = await prisma.expenses.create({
            data: {
                UserID,
                Amount,
                ExpenseDate: new Date(ExpenseDate),
                ExpenseDetail,
                CategoryID: CategoryID ? parseInt(CategoryID) : null,
                PeopleID: actualPeopleId,
            }
        });

        return NextResponse.json({ message: "Expense created successfully", expense }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ message: "Error creating expense", error: String(error) }, { status: 500 });
    }
}

export async function PUT(req: Request) {
    try {
        const body = await req.json();
        const { ExpenseID, Amount, ExpenseDate, ExpenseDetail, CategoryID, UserID } = body;

        if (!ExpenseID) {
            return NextResponse.json({ message: "ExpenseID is required" }, { status: 400 });
        }

        // Verify ownership
        const existing = await prisma.expenses.findFirst({ where: { ExpenseID, UserID } });
        if (!existing) {
            return NextResponse.json({ message: "Expense not found or unauthorized" }, { status: 404 });
        }

        const expense = await prisma.expenses.update({
            where: { ExpenseID },
            data: {
                Amount,
                ExpenseDate: new Date(ExpenseDate),
                ExpenseDetail,
                CategoryID: CategoryID ? parseInt(CategoryID) : null,
            }
        });

        return NextResponse.json({ message: "Expense updated successfully", expense }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: "Error updating expense", error: String(error) }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const expenseId = searchParams.get("id");
        const userId = searchParams.get("userId");

        if (!expenseId || !userId) {
            return NextResponse.json({ message: "ID and UserID required" }, { status: 400 });
        }

        const existing = await prisma.expenses.findFirst({ where: { ExpenseID: parseInt(expenseId), UserID: parseInt(userId) } });
        if (!existing) {
            return NextResponse.json({ message: "Expense not found or unauthorized" }, { status: 404 });
        }

        await prisma.expenses.delete({
            where: { ExpenseID: parseInt(expenseId) }
        });

        return NextResponse.json({ message: "Expense deleted successfully" }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: "Error deleting expense", error: String(error) }, { status: 500 });
    }
}
