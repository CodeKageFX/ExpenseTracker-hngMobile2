export interface Transaction {
    id: string;
    amount: number;
    type: "income" | "expense";
    category: string;
    description: string;
    date: string;
    isRecurring: boolean;
    recurringInterval: "daily" | "weekly" | "monthly" | null;
    createdAt: string;
    updatedAt: string;
}

export interface Budget {
    id: string;
    category: string;
    limit: number;
    spent: number;
    period: "monthly" | "yearly";
    createdAt: string;
    updatedAt: string;
}