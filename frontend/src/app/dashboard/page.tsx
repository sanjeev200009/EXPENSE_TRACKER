'use client';

import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ExpenseModal } from '@/components/ExpenseModal';
import {
    Plus,
    LogOut,
    DollarSign,
    Calendar,
    PieChart as PieChartIcon,
    Trash2,
    Edit2
} from 'lucide-react';
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    Legend
} from 'recharts';

interface Expense {
    id: number;
    title: string;
    amount: number;
    category: string;
    date: string;
}

interface Stats {
    totalAllTime: number;
    totalMonthly: number;
    categoryStats: { category: string; amount: number }[];
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

export default function DashboardPage() {
    const { user, logout, loading: authLoading } = useAuth();
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [stats, setStats] = useState<Stats | null>(null);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);

    const fetchData = async () => {
        try {
            const [expensesRes, statsRes] = await Promise.all([
                api.get('/expenses'),
                api.get('/dashboard/stats')
            ]);
            setExpenses(expensesRes.data);
            setStats(statsRes.data);
        } catch (error) {
            console.error('Failed to fetch data', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!authLoading && !user) {
            // Handled by AuthContext redirect or middleware, but for safety:
            // router.push('/login'); is in AuthContext
        } else if (user) {
            fetchData();
        }
    }, [user, authLoading]);

    const handleEdit = (expense: Expense) => {
        setSelectedExpense(expense);
        setIsModalOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (confirm('Are you sure you want to delete this expense?')) {
            try {
                await api.delete(`/expenses/${id}`);
                fetchData();
            } catch (error) {
                console.error('Failed to delete expense', error);
            }
        }
    };

    if (authLoading || loading) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navbar */}
            <nav className="bg-white border-b border-gray-200 px-4 py-2.5 fixed w-full z-10">
                <div className="flex justify-between items-center max-w-7xl mx-auto">
                    <div className="flex items-center">
                        <span className="text-xl font-bold text-blue-600">TrackIt</span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <span className="text-gray-700 font-medium">Hi, {user?.name}</span>
                        <button
                            onClick={logout}
                            className="flex items-center text-gray-500 hover:text-red-600 transition"
                        >
                            <LogOut className="h-5 w-5 mr-1" />
                            Logout
                        </button>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="pt-20 pb-10 px-4 max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                    <button
                        onClick={() => { setSelectedExpense(null); setIsModalOpen(true); }}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700 transition"
                    >
                        <Plus className="h-5 w-5 mr-1" />
                        Add Expense
                    </button>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
                            <DollarSign className="h-4 w-4 text-gray-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-blue-600">${stats?.totalAllTime.toFixed(2)}</div>
                            <p className="text-xs text-gray-500">Lifetime tracking</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Monthly Total</CardTitle>
                            <Calendar className="h-4 w-4 text-gray-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-green-600">${stats?.totalMonthly.toFixed(2)}</div>
                            <p className="text-xs text-gray-500">Current month spending</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Recent Expenses</CardTitle>
                            <Plus className="h-4 w-4 text-gray-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{expenses.length}</div>
                            <p className="text-xs text-gray-500">Total items recorded</p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Chart */}
                    <Card className="lg:col-span-1">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center">
                                <PieChartIcon className="h-5 w-5 mr-2 text-blue-500" />
                                Category Split
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="h-[300px]">
                            {stats?.categoryStats.length ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={stats.categoryStats}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={80}
                                            paddingAngle={5}
                                            dataKey="amount"
                                            nameKey="category"
                                        >
                                            {stats.categoryStats.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                        <Legend verticalAlign="bottom" height={36} />
                                    </PieChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="h-full flex items-center justify-center text-gray-400">No data available</div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Table */}
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle className="text-lg">Recent Transactions</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                        <tr>
                                            <th className="px-4 py-3">Title</th>
                                            <th className="px-4 py-3">Category</th>
                                            <th className="px-4 py-3">Date</th>
                                            <th className="px-4 py-3">Amount</th>
                                            <th className="px-4 py-3 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {expenses.map((expense) => (
                                            <tr key={expense.id} className="hover:bg-gray-50 transition">
                                                <td className="px-4 py-4 font-medium text-gray-900">{expense.title}</td>
                                                <td className="px-4 py-4 text-gray-600">
                                                    <span className="px-2 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold">
                                                        {expense.category}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-4 text-gray-500">
                                                    {new Date(expense.date).toLocaleDateString()}
                                                </td>
                                                <td className="px-4 py-4 font-bold text-gray-900">
                                                    ${expense.amount.toFixed(2)}
                                                </td>
                                                <td className="px-4 py-4 text-right">
                                                    <div className="flex justify-end space-x-2">
                                                        <button
                                                            onClick={() => handleEdit(expense)}
                                                            className="p-1 text-gray-400 hover:text-blue-600 transition"
                                                        >
                                                            <Edit2 className="h-4 w-4" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(expense.id)}
                                                            className="p-1 text-gray-400 hover:text-red-600 transition"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                        {expenses.length === 0 && (
                                            <tr>
                                                <td colSpan={5} className="px-4 py-10 text-center text-gray-400">
                                                    No expenses found. Add your first expense to get started!
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </main>

            <ExpenseModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={fetchData}
                expense={selectedExpense}
            />
        </div>
    );
}
