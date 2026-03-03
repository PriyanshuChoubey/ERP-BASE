export interface Student {
    id: string;
    name: string;
    phone: string; // Whatsapp number
    email?: string;
    fatherName: string;
    address?: string;
    parentsNumber?: string;
    feeDate: number; // Day of the month (1-31)
    feeAmount: number;
    course?: string;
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
