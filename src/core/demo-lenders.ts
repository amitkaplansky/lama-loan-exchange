import { BorrowerType, LoanType, Industry, State } from './types';
import { Constraint } from './constraints';
import { Lender } from './lenders';
import { PROPERTY_NAMES } from './property-names';

export class FirstLamaBank extends Lender {
  constructor() {
    super('First Lama Bank');
    this.constraints = [
      Constraint.func(PROPERTY_NAMES.BORROWER_TYPE).equals(BorrowerType.CONSUMER),
      Constraint.func(PROPERTY_NAMES.RISK_LEVEL).lessThan(80)
    ];
  }
}

export class BankHaPoalama extends Lender {
  constructor() {
    super('Bank HaPoalama');
    this.constraints = [
      Constraint.func(PROPERTY_NAMES.LOAN_TYPE).equals(LoanType.STUDENT_LOAN),
      Constraint.func(PROPERTY_NAMES.STATE).equals(State.CALIFORNIA),
      Constraint.func(PROPERTY_NAMES.RISK_LEVEL).lessThan(60)
    ];
  }
}

export class SaltAndPepper extends Lender {
  constructor() {
    super('Salt and Pepper');
    this.constraints = [
      Constraint.func(PROPERTY_NAMES.BORROWER_TYPE).equals(BorrowerType.BUSINESS),
      Constraint.func(PROPERTY_NAMES.REQUESTED_AMOUNT).greaterThan(500000),
      Constraint.func(PROPERTY_NAMES.RISK_LEVEL).lessThan(80)
    ];
  }
}

export class BankOtzarHalama extends Lender {
  constructor() {
    super('Bank Otzar Halama');
    this.constraints = [
      Constraint.func(PROPERTY_NAMES.LOAN_TYPE).equals(LoanType.LINE_OF_CREDIT),
      Constraint.func(PROPERTY_NAMES.INDUSTRY).equals(Industry.RESTAURANT)
    ];
  }
}

export class LamaInternationalBank extends Lender {
  constructor() {
    super('Lama International Bank');
    this.constraints = [
      Constraint.func(PROPERTY_NAMES.REQUESTED_AMOUNT).lessThan(200000)
    ];
  }
}