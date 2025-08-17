import express from 'express';
import loanRoutes from './routes/loanRoutes';

const app = express();
const port = 3000;

app.use(express.json());
app.use('/', loanRoutes);

app.listen(port, () => {
  console.log(`Lama Loan Exchange API running on port ${port}`);
});

export default app;