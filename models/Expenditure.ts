import pool from '../config/database.js';

export const createExpenditure = async (baseId: number, equipmentTypeId: number, quantity: number, expenditureDate: string, reason: string, userId: number) => {
  const [result]: any = await pool.query(
    'INSERT INTO mrt_expenditures (mrt_bas_id, mrt_eqt_id, mrt_exp_quantity, mrt_exp_expenditure_date, mrt_exp_reason, mrt_usr_id) VALUES (?, ?, ?, ?, ?, ?)',
    [baseId, equipmentTypeId, quantity, expenditureDate, reason, userId]
  );
  return result.insertId;
};

export const getExpenditures = async (filters: any) => {
  let query = `
    SELECT 
      ex.mrt_exp_id as id,
      ex.mrt_exp_quantity as quantity,
      ex.mrt_exp_expenditure_date as expenditure_date,
      ex.mrt_exp_reason as reason,
      b.mrt_bas_name as base_name,
      e.mrt_eqt_name as equipment_name,
      u.mrt_usr_username as created_by_name
    FROM mrt_expenditures ex
    JOIN mrt_bases b ON ex.mrt_bas_id = b.mrt_bas_id
    JOIN mrt_equipment_types e ON ex.mrt_eqt_id = e.mrt_eqt_id
    JOIN mrt_users u ON ex.mrt_usr_id = u.mrt_usr_id
    WHERE 1=1
  `;

  const params: any[] = [];

  if (filters.baseId) {
    query += ' AND ex.mrt_bas_id = ?';
    params.push(filters.baseId);
  }

  if (filters.equipmentTypeId) {
    query += ' AND ex.mrt_eqt_id = ?';
    params.push(filters.equipmentTypeId);
  }

  if (filters.startDate && filters.endDate) {
    query += ' AND ex.mrt_exp_expenditure_date BETWEEN ? AND ?';
    params.push(filters.startDate, filters.endDate);
  }

  query += ' ORDER BY ex.mrt_exp_expenditure_date DESC';

  const [rows] = await pool.query(query, params);
  return rows;
};

export const getExpendituresTotal = async (filters: any) => {
  let query = 'SELECT COALESCE(SUM(mrt_exp_quantity), 0) as total FROM mrt_expenditures WHERE 1=1';
  const params: any[] = [];

  if (filters.baseId) {
    query += ' AND mrt_bas_id = ?';
    params.push(filters.baseId);
  }

  if (filters.equipmentTypeId) {
    query += ' AND mrt_eqt_id = ?';
    params.push(filters.equipmentTypeId);
  }

  if (filters.startDate && filters.endDate) {
    query += ' AND mrt_exp_expenditure_date BETWEEN ? AND ?';
    params.push(filters.startDate, filters.endDate);
  }

  const [rows]: any = await pool.query(query, params);
  return rows[0].total;
};
