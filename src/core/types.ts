export enum BorrowerType {
  CONSUMER = 'consumer',
  BUSINESS = 'business'
}

export enum LoanType {
  STUDENT_LOAN = 'Student Loan',
  EQUIPMENT_FINANCING = 'Equipment Financing Loan',
  WORKING_CAPITAL = 'Working Capital Loan',
  TERM_LOAN = 'Term Loan',
  LINE_OF_CREDIT = 'Line Of Credit Loan',
  SBA_LOAN = 'SB.A Loan'
}

export enum Industry {
  RESTAURANT = 'Restaurant',
  TRAVEL = 'Travel',
  CONSTRUCTION = 'Construction',
  AGRICULTURE = 'agriculture'
}

export enum State {
  CALIFORNIA = 'CA',
  NEW_YORK = 'NY',
  TEXAS = 'TX',
  FLORIDA = 'FL'
}

export interface LoanApplication {
  requestedAmount: number;
  borrowerType: BorrowerType;
  loanType: LoanType;
  industry?: Industry;
  state: State;
  riskLevel: number;
}