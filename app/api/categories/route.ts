import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const userId = searchParams.get("userId");
        const type = searchParams.get("type"); // "expense" or "income"

        if (!userId) {
            return NextResponse.json({ message: "User ID is required" }, { status: 400 });
        }

        const isExpense = type === "expense";
        const isIncome = type === "income";

        const categories = await prisma.categories.findMany({
            where: {
                UserID: parseInt(userId),
                ...(isExpense ? { IsExpense: true } : {}),
                ...(isIncome ? { IsIncome: true } : {})
            },
            orderBy: { CategoryName: "asc" },
        });

        // Ensure default categories exist if completely empty (only auto seed if fetching by type, not generic dashboard list)
        if (categories.length === 0 && type) {
            let defaults = [];
            if (isExpense) {
                defaults = ["Food", "Transport", "Utilities", "Entertainment", "Housing", "Other"];
            } else if (isIncome) {
                defaults = ["Salary", "Freelance", "Investment", "Gift", "Other"];
            }

            for (const catName of defaults) {
                await prisma.categories.create({
                    data: {
                        CategoryName: catName,
                        IsExpense: isExpense,
                        IsIncome: isIncome,
                        IsActive: true,
                        UserID: parseInt(userId)
                    }
                });
            }
            // re-fetch
            const newCategories = await prisma.categories.findMany({
                where: {
                    UserID: parseInt(userId),
                    ...(isExpense ? { IsExpense: true } : {}),
                    ...(isIncome ? { IsIncome: true } : {})
                },
                orderBy: { CategoryName: "asc" },
            });
            return NextResponse.json({ categories: newCategories }, { status: 200 });
        }

        return NextResponse.json({ categories }, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { message: "Error fetching categories", error: String(error) },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { UserID, CategoryName, IsExpense, IsIncome, Description } = body;

        if (!UserID || !CategoryName) {
            return NextResponse.json({ message: "User ID and Category Name are required" }, { status: 400 });
        }

        const category = await prisma.categories.create({
            data: {
                UserID: parseInt(UserID),
                CategoryName,
                IsExpense: !!IsExpense,
                IsIncome: !!IsIncome,
                IsActive: true,
                Description: Description || null,
            }
        });

        return NextResponse.json({ message: "Category created successfully", category }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ message: "Error creating category", error: String(error) }, { status: 500 });
    }
}

export async function PUT(req: Request) {
    try {
        const body = await req.json();
        const { CategoryID, UserID, CategoryName, IsExpense, IsIncome, Description } = body;

        if (!CategoryID) {
            return NextResponse.json({ message: "CategoryID is required" }, { status: 400 });
        }

        const existing = await prisma.categories.findFirst({ where: { CategoryID, UserID } });
        if (!existing) {
            return NextResponse.json({ message: "Category not found or unauthorized" }, { status: 404 });
        }

        const category = await prisma.categories.update({
            where: { CategoryID },
            data: {
                CategoryName,
                IsExpense: !!IsExpense,
                IsIncome: !!IsIncome,
                Description: Description || null,
            }
        });

        return NextResponse.json({ message: "Category updated successfully", category }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: "Error updating category", error: String(error) }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const categoryId = searchParams.get("id");
        const userId = searchParams.get("userId");

        if (!categoryId || !userId) {
            return NextResponse.json({ message: "ID and UserID required" }, { status: 400 });
        }

        const existing = await prisma.categories.findFirst({ where: { CategoryID: parseInt(categoryId), UserID: parseInt(userId) } });
        if (!existing) {
            return NextResponse.json({ message: "Category not found or unauthorized" }, { status: 404 });
        }

        // Optional: Ensure not deleting categories currently used in expenses/incomes. Just letting Prisma throw foreign key error if used.
        await prisma.categories.delete({
            where: { CategoryID: parseInt(categoryId) }
        });

        return NextResponse.json({ message: "Category deleted successfully" }, { status: 200 });
    } catch (error) {
        // Can handle MySQL specific error code for foreign key violation
        return NextResponse.json({ message: "Cannot delete category in use, or database error.", error: String(error) }, { status: 500 });
    }
}
