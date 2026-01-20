
export interface EarningStream {
  id: string;
  title: string;
  description: string;
  icon: string;
  potential: string;
}

export interface WalletMetric {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
}

export enum PaymentMethod {
  TRC20 = 'TRC20',
  STRIPE = 'STRIPE'
}

export interface Transaction {
  id: string;
  date: string;
  type: string;
  amount: string;
  status: 'Completed' | 'Pending' | 'Failed';
}
