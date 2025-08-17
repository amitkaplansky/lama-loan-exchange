import express from 'express';
import { LoanApplication } from '../core/types';
import { LoanMatchingService } from '../services/matchingService';

const router = express.Router();
const matchingService = new LoanMatchingService();

router.post('/applicationMatch', (req, res) => {
  try {
    const loanApplication: LoanApplication = req.body;
    
    if (!loanApplication.requestedAmount || !loanApplication.borrowerType || 
        !loanApplication.loanType || !loanApplication.state || 
        loanApplication.riskLevel === undefined) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const matches = matchingService.matchLenders(loanApplication);
    res.json(matches);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;