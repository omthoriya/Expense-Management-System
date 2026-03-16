import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const users = await prisma.users.count();
    
    // Aggregate sum amounts 
    const expensesAgg = await prisma.expenses.aggregate({
      _sum: { Amount: true }
    });
    const expenses = Number(expensesAgg._sum.Amount || 0);

    const incomesAgg = await prisma.incomes.aggregate({
      _sum: { Amount: true }
    });
    const incomes = Number(incomesAgg._sum.Amount || 0);

    const categories = await prisma.categories.count();

    // Latest activities check
    const recentActivities = await prisma.expenses.findMany({
        take: 3,
        orderBy: { ExpenseDate: 'desc'},
        select: { ExpenseDetail: true, ExpenseDate: true },
    });

    return NextResponse.json({
      users,
      expenses,
      incomes,
      categories,
      recentActivities
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Error fetching stats", error: String(error) },
      { status: 500 }
    );
  }
}
