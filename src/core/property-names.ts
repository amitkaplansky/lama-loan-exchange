import { LoanApplication } from './types';

export const PROPERTY_NAMES = {
  REQUESTED_AMOUNT: 'requestedAmount' as keyof LoanApplication,
  BORROWER_TYPE: 'borrowerType' as keyof LoanApplication,
  LOAN_TYPE: 'loanType' as keyof LoanApplication,
  INDUSTRY: 'industry' as keyof LoanApplication,
  STATE: 'state' as keyof LoanApplication,
  RISK_LEVEL: 'riskLevel' as keyof LoanApplication
} as const;