import { Request, Response } from 'express';
import * as Purchase from '../models/Purchase.js';
import * as Transfer from '../models/Transfer.js';
import * as Assignment from '../models/Assignment.js';
import * as Expenditure from '../models/Expenditure.js';

export const getDashboardMetrics = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate, baseId, equipmentTypeId } = req.query;
    const user = req.user!;

    const filters: any = {
      baseId: user.role === 'base_commander' ? user.baseId : baseId,
      equipmentTypeId,
      startDate,
      endDate
    };

    const [purchasesTotal, transfersInTotal, transfersOutTotal, assignedTotal, expendedTotal] = await Promise.all([
      Purchase.getPurchasesTotal(filters),
      Transfer.getTransfersInTotal(filters),
      Transfer.getTransfersOutTotal(filters),
      Assignment.getAssignmentsTotal(filters),
      Expenditure.getExpendituresTotal(filters)
    ]);

    const netMovement = purchasesTotal + transfersInTotal - transfersOutTotal;
    const openingBalance = 0;
    const closingBalance = openingBalance + netMovement - assignedTotal - expendedTotal;

    res.json({
      openingBalance,
      closingBalance,
      netMovement,
      purchases: purchasesTotal,
      transfersIn: transfersInTotal,
      transfersOut: transfersOutTotal,
      assigned: assignedTotal,
      expended: expendedTotal
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch dashboard metrics' });
  }
};
