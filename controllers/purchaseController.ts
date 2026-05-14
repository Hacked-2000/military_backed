import { Request, Response } from 'express';
import * as Purchase from '../models/Purchase.js';

export const createPurchase = async (req: Request, res: Response) => {
  try {
    const { baseId, equipmentTypeId, quantity, purchaseDate } = req.body;
    const user = req.user!;

    if (user.role === 'base_commander' && user.baseId !== parseInt(baseId)) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const id = await Purchase.createPurchase(baseId, equipmentTypeId, quantity, purchaseDate, user.id);
    res.status(201).json({ id, message: 'Purchase recorded successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create purchase' });
  }
};

export const getPurchases = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate, baseId, equipmentTypeId } = req.query;
    const user = req.user!;

    const filters: any = {
      baseId: user.role === 'base_commander' ? user.baseId : baseId,
      equipmentTypeId,
      startDate,
      endDate
    };

    const purchases = await Purchase.getPurchases(filters);
    res.json(purchases);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch purchases' });
  }
};
