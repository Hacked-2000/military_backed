import pool from '../config/database.js';

export const createPurchase = async (baseId: number, equipmentTypeId: number, quantity: number, purchaseDate: string, userId: number) => {
  const [result]: any = await pool.query(
    'INSERT INTO mrt_purchases (mrt_bas_id, mrt_eqt_id, mrt_pur_quantity, mrt_pur_purchase_date, mrt_usr_id) VALUES (?, ?, ?, ?, ?)',
    [baseId, equipmentTypeId, quantity, purchaseDate, userId]
  );
  return result.insertId;
};

export const getPurchases = async (filters: any) => {
  let query = `
    SELECT 
      p.mrt_pur_id as id,
      p.mrt_pur_quantity as quantity,
      p.mrt_pur_purchase_date as purchase_date,
      b.mrt_bas_name as base_name,
      e.mrt_eqt_name as equipment_name,
      u.mrt_usr_username as created_by_name
    FROM mrt_purchases p
    JOIN mrt_bases b ON p.mrt_bas_id = b.mrt_bas_id
    JOIN mrt_equipment_types e ON p.mrt_eqt_id = e.mrt_eqt_id
    JOIN mrt_users u ON p.mrt_usr_id = u.mrt_usr_id
    WHERE 1=1
  `;

  const params: any[] = [];

  if (filters.baseId) {
    query += ' AND p.mrt_bas_id = ?';
    params.push(filters.baseId);
  }

  if (filters.equipmentTypeId) {
    query += ' AND p.mrt_eqt_id = ?';
    params.push(filters.equipmentTypeId);
  }

  if (filters.startDate && filters.endDate) {
    query += ' AND p.mrt_pur_purchase_date BETWEEN ? AND ?';
    params.push(filters.startDate, filters.endDate);
  }

  query += ' ORDER BY p.mrt_pur_purchase_date DESC';

  const [rows] = await pool.query(query, params);
  return rows;
};

export const getPurchasesTotal = async (filters: any) => {
  let query = 'SELECT COALESCE(SUM(mrt_pur_quantity), 0) as total FROM mrt_purchases WHERE 1=1';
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
    query += ' AND mrt_pur_purchase_date BETWEEN ? AND ?';
    params.push(filters.startDate, filters.endDate);
  }

  const [rows]: any = await pool.query(query, params);
  return rows[0].total;
};
