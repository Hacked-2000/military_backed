import { Request, Response } from 'express';
import * as Base from '../models/Base.js';
import * as Equipment from '../models/Equipment.js';

export const getBases = async (req: Request, res: Response) => {
  try {
    const bases = await Base.getAllBases();
    res.json(bases);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bases' });
  }
};

export const getEquipmentTypes = async (req: Request, res: Response) => {
  try {
    const equipmentTypes = await Equipment.getAllEquipmentTypes();
    res.json(equipmentTypes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch equipment types' });
  }
};
