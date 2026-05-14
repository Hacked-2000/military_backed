import { Request, Response } from 'express';
import * as Assignment from '../models/Assignment.js';
import * as Expenditure from '../models/Expenditure.js';

export const createAssignment = async (req: Request, res: Response) => {
  try {
    const { baseId, equipmentTypeId, quantity, assignedTo, assignmentDate } = req.body;
    const user = req.user!;

    if (user.role === 'base_commander' && user.baseId !== parseInt(baseId)) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const id = await Assignment.createAssignment(baseId, equipmentTypeId, quantity, assignedTo, assignmentDate, user.id);
    res.status(201).json({ id, message: 'Assignment recorded successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create assignment' });
  }
};

export const getAssignments = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate, baseId, equipmentTypeId } = req.query;
    const user = req.user!;

    const filters: any = {
      baseId: user.role === 'base_commander' ? user.baseId : baseId,
      equipmentTypeId,
      startDate,
      endDate
    };

    const assignments = await Assignment.getAssignments(filters);
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch assignments' });
  }
};

export const createExpenditure = async (req: Request, res: Response) => {
  try {
    const { baseId, equipmentTypeId, quantity, expenditureDate, reason } = req.body;
    const user = req.user!;

    if (user.role === 'base_commander' && user.baseId !== parseInt(baseId)) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const id = await Expenditure.createExpenditure(baseId, equipmentTypeId, quantity, expenditureDate, reason, user.id);
    res.status(201).json({ id, message: 'Expenditure recorded successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create expenditure' });
  }
};

export const getExpenditures = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate, baseId, equipmentTypeId } = req.query;
    const user = req.user!;

    const filters: any = {
      baseId: user.role === 'base_commander' ? user.baseId : baseId,
      equipmentTypeId,
      startDate,
      endDate
    };

    const expenditures = await Expenditure.getExpenditures(filters);
    res.json(expenditures);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch expenditures' });
  }
};
