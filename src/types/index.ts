export interface Student {
    id: string;
    name: string;
    phone: string;
    email?: string;
    course: string;
    feeAmount: number;
    joinDate: string;
    status: 'active' | 'inactive';
}

export type PaymentStatus = 'paid' | 'upcoming' | 'due';

export interface PaymentRecord {
    id: string;
    studentId: string;
    month: number; // 0-11
    year: number;
    status: PaymentStatus;
    amountPaid?: number;
    paymentDate?: string;
    dueDate: string;
}

export interface DashboardStats {
    totalStudents: number;
    totalRevenueCollected: number;
    totalRevenueLeft: number;
    newStudentsJoined: number;
    studentsLeft: number;
    month: number;
    year: number;
}
