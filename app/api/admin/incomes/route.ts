import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const incomes = await prisma.incomes.findMany({
      include: {
        users: {
            select: { UserName: true, EmailAddress: true }
        },
        categories: {
            select: { CategoryName: true }
        }
      },
      orderBy: {
        IncomeDate: 'desc'
      }
    });

    const incomesAgg = await prisma.incomes.aggregate({
      _sum: { Amount: true }
    });
    const totalAmount = Number(incomesAgg._sum.Amount || 0);

    return NextResponse.json({
      stats: {
          totalCount: incomes.length,
          totalAmount: totalAmount
      },
      incomes
    }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Error fetching all incomes", error: String(error) },
      { status: 500 }
    );
  }
}
