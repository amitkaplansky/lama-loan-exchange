import { LoanApplication } from './types';
import { ConstraintFn } from './constraints';

export abstract class Lender {
  protected constraints: ConstraintFn[] = [];
  
  constructor(public name: string) {}

  meetsConstraints(application: LoanApplication): boolean {
    return this.constraints.every(constraint => constraint(application));
  }

  getPriorityScore(): number {
    return this.constraints.length;
  }
}