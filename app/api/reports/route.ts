import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const userId = searchParams.get("userId");
        const filter = searchParams.get("filter") || "all"; // all, this_month, last_month, this_year

        if (!userId) {
            return NextResponse.json({ message: "User ID is required" }, { status: 400 });
        }

        const UserID = parseInt(userId);

        let dateFilter = {};
        const now = new Date();

        if (filter === "this_month") {
            const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
            dateFilter = { gte: startOfMonth };
        } else if (filter === "last_month") {
            const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
            const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);
            dateFilter = { gte: startOfLastMonth, lte: endOfLastMonth };
        } else if (filter === "this_year") {
            const startOfYear = new Date(now.getFullYear(), 0, 1);
            dateFilter = { gte: startOfYear };
        }

        const expenseWhere = { UserID, ...(Object.keys(dateFilter).length > 0 ? { ExpenseDate: dateFilter } : {}) };
        const incomeWhere = { UserID, ...(Object.keys(dateFilter).length > 0 ? { IncomeDate: dateFilter } : {}) };

        // Fetch aggregate totals
        const expensesAgg = await prisma.expenses.aggregate({
            where: expenseWhere,
            _sum: { Amount: true },
        });

        const incomesAgg = await prisma.incomes.aggregate({
            where: incomeWhere,
            _sum: { Amount: true },
        });

        const totalExpenses = Number(expensesAgg._sum.Amount || 0);
        const totalIncomes = Number(incomesAgg._sum.Amount || 0);
        const balance = totalIncomes - totalExpenses;

        // Fetch category breakdown for Expenses
        const expenseCategories = await prisma.expenses.groupBy({
            by: ['CategoryID'],
            where: expenseWhere,
            _sum: { Amount: true },
        });

        const categoriesData = await prisma.categories.findMany({
            where: { UserID },
            select: { CategoryID: true, CategoryName: true, IsExpense: true, IsIncome: true }
        });

        const expenseBreakdown = expenseCategories.map(ec => {
            const cat = categoriesData.find(c => c.CategoryID === ec.CategoryID);
            return {
                category: cat ? cat.CategoryName : "Other",
                amount: Number(ec._sum.Amount || 0),
                percentage: totalExpenses > 0 ? (Number(ec._sum.Amount || 0) / totalExpenses) * 100 : 0
            };
        }).sort((a, b) => b.amount - a.amount);

        // Recent items
        const recentExpenses = await prisma.expenses.findMany({
            where: expenseWhere,
            orderBy: { ExpenseDate: 'desc' },
            take: 10,
            include: { categories: true }
        });

        const recentIncomes = await prisma.incomes.findMany({
            where: incomeWhere,
            orderBy: { IncomeDate: 'desc' },
            take: 10,
            include: { categories: true }
        });

        const allTransactions = [
            ...recentExpenses.map(e => ({
                id: `exp_${e.ExpenseID}`,
                type: 'expense',
                amount: Number(e.Amount),
                date: e.ExpenseDate,
                category: e.categories?.CategoryName || 'Other',
                desc: e.ExpenseDetail
            })),
            ...recentIncomes.map(i => ({
                id: `inc_${i.IncomeID}`,
                type: 'income',
                amount: Number(i.Amount),
                date: i.IncomeDate,
                category: i.categories?.CategoryName || 'Other',
                desc: i.IncomeDetail
            }))
        ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 15);

        return NextResponse.json({
            summary: {
                totalIncome: totalIncomes,
                totalExpense: totalExpenses,
                balance
            },
            expenseBreakdown,
            transactions: allTransactions
        }, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { message: "Error fetching reports", error: String(error) },
            { status: 500 }
        );
    }
}
