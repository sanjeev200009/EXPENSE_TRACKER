import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateExpenseDto, UpdateExpenseDto } from './dto/expense.dto';

@Injectable()
export class ExpensesService {
    constructor(private prisma: PrismaService) { }

    async create(userId: number, createExpenseDto: CreateExpenseDto) {
        return this.prisma.expense.create({
            data: {
                ...createExpenseDto,
                date: new Date(createExpenseDto.date),
                userId,
            },
        });
    }

    async findAll(userId: number) {
        return this.prisma.expense.findMany({
            where: { userId },
            orderBy: { date: 'desc' },
        });
    }

    async findOne(userId: number, id: number) {
        const expense = await this.prisma.expense.findUnique({
            where: { id },
        });

        if (!expense || expense.userId !== userId) {
            throw new NotFoundException(`Expense with ID ${id} not found`);
        }

        return expense;
    }

    async update(userId: number, id: number, updateExpenseDto: UpdateExpenseDto) {
        await this.findOne(userId, id); // Ensure it exists and belongs to user

        return this.prisma.expense.update({
            where: { id },
            data: {
                ...updateExpenseDto,
                date: updateExpenseDto.date ? new Date(updateExpenseDto.date) : undefined,
            },
        });
    }

    async remove(userId: number, id: number) {
        await this.findOne(userId, id); // Ensure it exists and belongs to user

        return this.prisma.expense.delete({
            where: { id },
        });
    }
}
