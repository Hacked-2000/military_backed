import { Request, Response } from 'express';
import * as Transfer from '../models/Transfer.js';

export const createTransfer = async (req: Request, res: Response) => {
  try {
    const { fromBaseId, toBaseId, equipmentTypeId, quantity, transferDate } = req.body;
    const user = req.user!;

    if (user.role === 'base_commander' && user.baseId !== parseInt(fromBaseId)) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const id = await Transfer.createTransfer(fromBaseId, toBaseId, equipmentTypeId, quantity, transferDate, user.id);
    res.status(201).json({ id, message: 'Transfer recorded successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create transfer' });
  }
};

export const getTransfers = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate, baseId, equipmentTypeId } = req.query;
    const user = req.user!;

    const filters: any = {
      baseId: user.role === 'base_commander' ? user.baseId : baseId,
      equipmentTypeId,
      startDate,
      endDate
    };

    const transfers = await Transfer.getTransfers(filters);
    res.json(transfers);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch transfers' });
  }
};
