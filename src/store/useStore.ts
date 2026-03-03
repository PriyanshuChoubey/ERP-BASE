import { create } from 'zustand';
import { Student, PaymentRecord, DashboardStats } from '../types';

interface AppState {
    students: Student[];
    payments: PaymentRecord[];
    user: { name: string; email: string } | null;
    addStudent: (student: Omit<Student, 'id' | 'status'>) => void;
    updateStudent: (id: string, updates: Partial<Student>) => void;
    togglePaymentStatus: (studentId: string, month: number, year: number) => void;
    setUser: (user: { name: string; email: string } | null) => void;
    getDashboardStats: (month: number, year: number) => DashboardStats;
}

export const useStore = create<AppState>((set, get) => ({
    students: [
        {
            id: '1',
            name: 'John Doe',
            phone: '1234567890',
            course: 'Maths',
            fatherName: 'Mr. Doe',
            feeDate: 5,
            feeAmount: 1000,
            joinDate: '2025-01-01',
            status: 'active'
        },
        {
            id: '2',
            name: 'Jane Smith',
            phone: '0987654321',
            course: 'Physics',
            fatherName: 'Mr. Smith',
            feeDate: 10,
            feeAmount: 1200,
            joinDate: '2025-02-15',
            status: 'active'
        },
    ],
    payments: [
        { id: 'p1', studentId: '1', month: new Date().getMonth(), year: new Date().getFullYear(), status: 'paid', amountPaid: 1000, paymentDate: '2026-03-01', dueDate: '2026-03-05' },
        { id: 'p2', studentId: '2', month: new Date().getMonth(), year: new Date().getFullYear(), status: 'due', dueDate: '2026-03-10' },
    ],
    user: { name: 'Coach Dev', email: 'coach@example.com' },

    setUser: (user) => set({ user }),

    addStudent: (studentData) => {
        const studentId = Math.random().toString(36).substr(2, 9);
        const newStudent: Student = {
            ...studentData,
            id: studentId,
            status: 'active',
        };

        set((state) => ({ students: [...state.students, newStudent] }));

        // Optionally initialize payment for current month
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();

        const dueDate = new Date(currentYear, currentMonth, studentData.feeDate).toISOString();

        const newPayment: PaymentRecord = {
            id: 'p_' + Math.random().toString(36).substr(2, 5),
            studentId: studentId,
            month: currentMonth,
            year: currentYear,
            status: now.getDate() > studentData.feeDate ? 'due' : 'upcoming',
            dueDate: dueDate
        };

        set((state) => ({ payments: [...state.payments, newPayment] }));
    },

    updateStudent: (id, updates) => {
        set((state) => ({
            students: state.students.map((s) => (s.id === id ? { ...s, ...updates } : s)),
        }));
    },

    togglePaymentStatus: (studentId, month, year) => {
        set((state) => {
            const existingPaymentIndex = state.payments.findIndex(
                (p) => p.studentId === studentId && p.month === month && p.year === year
            );

            if (existingPaymentIndex > -1) {
                const existingPayment = state.payments[existingPaymentIndex];
                const newStatus = existingPayment.status === 'paid' ? 'due' : 'paid';

                const newPayments = [...state.payments];
                newPayments[existingPaymentIndex] = {
                    ...existingPayment,
                    status: newStatus,
                    amountPaid: newStatus === 'paid' ? (state.students.find(s => s.id === studentId)?.feeAmount || 0) : undefined,
                    paymentDate: newStatus === 'paid' ? new Date().toISOString() : undefined
                };
                return { payments: newPayments };
            } else {
                // Create new payment record if it doesn't exist
                const student = state.students.find(s => s.id === studentId);
                if (!student) return state;

                const newPayment: PaymentRecord = {
                    id: 'p_' + Math.random().toString(36).substr(2, 9),
                    studentId,
                    month,
                    year,
                    status: 'paid',
                    amountPaid: student.feeAmount,
                    paymentDate: new Date().toISOString(),
                    dueDate: new Date(year, month, student.feeDate).toISOString()
                };
                return { payments: [...state.payments, newPayment] };
            }
        });
    },

    getDashboardStats: (month, year) => {
        const { students, payments } = get();
        const activeStudents = students.filter(s => s.status === 'active');
        const monthPayments = payments.filter(p => p.month === month && p.year === year);

        const paid = monthPayments.filter(p => p.status === 'paid');
        const totalRevenueCollected = paid.reduce((sum, p) => sum + (p.amountPaid || 0), 0);

        const expectedRevenue = activeStudents.reduce((sum, s) => sum + s.feeAmount, 0);
        const totalRevenueLeft = expectedRevenue - totalRevenueCollected;

        return {
            totalStudents: activeStudents.length,
            totalRevenueCollected,
            totalRevenueLeft,
            newStudentsJoined: 1, // Mock
            studentsLeft: 0, // Mock
            month,
            year
        };
    },
}));
