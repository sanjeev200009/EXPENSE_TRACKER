import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { startOfMonth, endOfMonth } from 'date-fns';

@Injectable()
export class DashboardService {
    constructor(private prisma: PrismaService) { }

    async getStats(userId: number) {
        const now = new Date();
        const monthStart = startOfMonth(now);
        const monthEnd = endOfMonth(now);

        const totalAllTime = await this.prisma.expense.aggregate({
            where: { userId },
            _sum: { amount: true },
        });

        const totalMonthly = await this.prisma.expense.aggregate({
            where: {
                userId,
                date: {
                    gte: monthStart,
                    lte: monthEnd,
                },
            },
            _sum: { amount: true },
        });

        const categoryStats = await this.prisma.expense.groupBy({
            by: ['category'],
            where: { userId },
            _sum: { amount: true },
        });

        return {
            totalAllTime: totalAllTime._sum.amount || 0,
            totalMonthly: totalMonthly._sum.amount || 0,
            categoryStats: categoryStats.map((stat) => ({
                category: stat.category,
                amount: stat._sum.amount || 0,
            })),
        };
    }
}
