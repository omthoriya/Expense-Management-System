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

        // Fetch Total Expenses
        const expensesAgg = await prisma.expenses.aggregate({
            where: { UserID },
            _sum: { Amount: true },
        });
        const totalExpenses = Number(expensesAgg._sum.Amount || 0);

        // Fetch Total Incomes
        const incomesAgg = await prisma.incomes.aggregate({
            where: { UserID },
            _sum: { Amount: true },
        });
        const totalIncome = Number(incomesAgg._sum.Amount || 0);

        // Fetch Total Savings
        const totalBalance = totalIncome - totalExpenses;
        const totalSavings = totalBalance > 0 ? totalBalance : 0;

        // Fetch Recent Transactions
        const recentExpenses = await prisma.expenses.findMany({
            where: { UserID },
            orderBy: { ExpenseDate: 'desc' },
            take: 5,
            include: { categories: true },
        });

        const recentIncomes = await prisma.incomes.findMany({
            where: { UserID },
            orderBy: { IncomeDate: 'desc' },
            take: 5,
            include: { categories: true },
        });

        const transactions = [
            ...recentExpenses.map(e => ({
                id: `exp_${e.ExpenseID}`,
                name: e.ExpenseDetail || e.categories?.CategoryName || "Expense",
                date: e.ExpenseDate,
                amount: Number(e.Amount),
                type: "expense",
                category: e.categories?.CategoryName || "Other"
            })),
            ...recentIncomes.map(i => ({
                id: `inc_${i.IncomeID}`,
                name: i.IncomeDetail || i.categories?.CategoryName || "Income",
                date: i.IncomeDate,
                amount: Number(i.Amount),
                type: "income",
                category: i.categories?.CategoryName || "Other"
            }))
        ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);

        // Chart Data Generation (Monthly for Current Year)
        const currentYear = new Date().getFullYear();
        const startOfYear = new Date(currentYear, 0, 1);
        const endOfYear = new Date(currentYear, 11, 31, 23, 59, 59);

        const yearExpenses = await prisma.expenses.findMany({
            where: { UserID, ExpenseDate: { gte: startOfYear, lte: endOfYear } },
            select: { Amount: true, ExpenseDate: true }
        });

        const yearIncomes = await prisma.incomes.findMany({
            where: { UserID, IncomeDate: { gte: startOfYear, lte: endOfYear } },
            select: { Amount: true, IncomeDate: true }
        });

        // Initialize 12 months data
        const monthlyData = Array.from({ length: 12 }, () => ({ expense: 0, income: 0 }));

        yearExpenses.forEach(e => {
            const month = new Date(e.ExpenseDate).getMonth();
            monthlyData[month].expense += Number(e.Amount);
        });

        yearIncomes.forEach(i => {
            const month = new Date(i.IncomeDate).getMonth();
            monthlyData[month].income += Number(i.Amount);
        });

        // Calculate relative heights for generic UI bar chart (0-100 scale)
        // We can use the max value between either income or expense in any month to scale
        let maxVal = 0;
        monthlyData.forEach(m => {
            if (m.expense > maxVal) maxVal = m.expense;
            if (m.income > maxVal) maxVal = m.income;
        });

        if (maxVal === 0) maxVal = 1; // Prevent division by zero

        const chartData = monthlyData.map(m => {
            // Here we just map a "net" positive/negative vibe, or just total activity.
            // For a simple single-bar chart, let's represent total absolute activity (income + expense) to show "volume of transactions", or just use Income for green bars. Let's use Income as height. 
            // We'll return the raw values and scale them on frontend, or pre-scale here.
            return {
                rawIncome: m.income,
                rawExpense: m.expense,
                heightPercent: Math.max(10, (m.income / maxVal) * 100), // Min 10% for visual
                expenseHeightPercent: Math.max(10, (m.expense / maxVal) * 100)
            };
        });

        return NextResponse.json({
            stats: {
                totalBalance,
                totalIncome,
                totalExpenses,
                totalSavings,
            },
            transactions,
            chartData // Added chart data here!
        }, { status: 200 });

    } catch (error) {
        return NextResponse.json(
            { message: "Error fetching dashboard data", error: String(error) },
            { status: 500 }
        );
    }
}
