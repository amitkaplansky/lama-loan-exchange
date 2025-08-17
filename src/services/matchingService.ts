import { LoanApplication } from '../core/types';
import { Lender } from '../core/lenders';
import { FirstLamaBank, BankHaPoalama, SaltAndPepper, BankOtzarHalama, LamaInternationalBank } from '../core/demo-lenders';

export class LoanMatchingService {
  private lenders: Lender[] = [
    new FirstLamaBank(),
    new BankHaPoalama(),
    new SaltAndPepper(),
    new BankOtzarHalama(),
    new LamaInternationalBank()
  ];

  matchLenders(application: LoanApplication): string[] {
    const qualifyingLenders = this.lenders
      .filter(lender => lender.meetsConstraints(application));
    

    const finalLenders = qualifyingLenders.length > 2
      ? qualifyingLenders.sort((a, b) => b.getPriorityScore() - a.getPriorityScore()).slice(0, 2)
      : qualifyingLenders;

    return finalLenders.map(lender => lender.name);
  }
}