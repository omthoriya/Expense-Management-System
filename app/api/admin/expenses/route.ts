import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const expenses = await prisma.expenses.findMany({
      include: {
        users: {
            select: { UserName: true, EmailAddress: true }
        },
        categories: {
            select: { CategoryName: true }
        }
      },
      orderBy: {
        ExpenseDate: 'desc'
      }
    });

    const expensesAgg = await prisma.expenses.aggregate({
      _sum: { Amount: true }
    });
    const totalAmount = Number(expensesAgg._sum.Amount || 0);

    return NextResponse.json({
      stats: {
          totalCount: expenses.length,
          totalAmount: totalAmount
      },
      expenses
    }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Error fetching all expenses", error: String(error) },
      { status: 500 }
    );
  }
}
