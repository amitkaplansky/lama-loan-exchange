import { LoanApplication } from './types';

export type ConstraintFn = (application: LoanApplication) => boolean;

export class Constraint {
  static func(propertyName: keyof LoanApplication) {
    return {
      equals: (value: any): ConstraintFn => (application) => application[propertyName] === value,
      notEquals: (value: any): ConstraintFn => (application) => application[propertyName] !== value,
      lessThan: (value: any): ConstraintFn => (application) => (application[propertyName] as number) < value,
      greaterThan: (value: any): ConstraintFn => (application) => (application[propertyName] as number) > value,
      lessThanOrEqual: (value: any): ConstraintFn => (application) => (application[propertyName] as number) <= value,
      greaterThanOrEqual: (value: any): ConstraintFn => (application) => (application[propertyName] as number) >= value
    };
  }
}

