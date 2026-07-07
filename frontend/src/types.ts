export interface Account { id: number; name: string; institution?: string; account_type: string; balance: number; current_balance: number; currency: string; color?: string; icon?: string; description?: string }
export interface Category { id: number; name: string; kind: string; color?: string; is_custom: boolean }
export interface Transaction { id: number; transaction_type: string; date: string; description: string; amount: number; category_id?: number; account_id?: number; observation?: string; tags?: string; recurring: boolean }
export interface Budget { id: number; name: string; limit_amount: number; month: string; category_id?: number }
