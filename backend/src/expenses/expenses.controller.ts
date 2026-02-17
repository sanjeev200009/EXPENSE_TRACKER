import { Controller, Get, Post, Body, Put, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { ExpensesService } from './expenses.service';
import { CreateExpenseDto, UpdateExpenseDto } from './dto/expense.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('expenses')
@UseGuards(JwtAuthGuard)
export class ExpensesController {
    constructor(private readonly expensesService: ExpensesService) { }

    @Post()
    create(@Req() req: any, @Body() createExpenseDto: CreateExpenseDto) {
        return this.expensesService.create(req.user.userId, createExpenseDto);
    }

    @Get()
    findAll(@Req() req: any) {
        return this.expensesService.findAll(req.user.userId);
    }

    @Get(':id')
    findOne(@Req() req: any, @Param('id') id: string) {
        return this.expensesService.findOne(req.user.userId, +id);
    }

    @Put(':id')
    update(@Req() req: any, @Param('id') id: string, @Body() updateExpenseDto: UpdateExpenseDto) {
        return this.expensesService.update(req.user.userId, +id, updateExpenseDto);
    }

    @Delete(':id')
    remove(@Req() req: any, @Param('id') id: string) {
        return this.expensesService.remove(req.user.userId, +id);
    }
}
