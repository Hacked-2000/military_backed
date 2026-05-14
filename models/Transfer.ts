import pool from '../config/database.js';

export const createTransfer = async (fromBaseId: number, toBaseId: number, equipmentTypeId: number, quantity: number, transferDate: string, userId: number) => {
  const [result]: any = await pool.query(
    'INSERT INTO mrt_transfers (mrt_trf_from_bas_id, mrt_trf_to_bas_id, mrt_eqt_id, mrt_trf_quantity, mrt_trf_transfer_date, mrt_usr_id) VALUES (?, ?, ?, ?, ?, ?)',
    [fromBaseId, toBaseId, equipmentTypeId, quantity, transferDate, userId]
  );
  return result.insertId;
};

export const getTransfers = async (filters: any) => {
  let query = `
    SELECT 
      t.mrt_trf_id as id,
      t.mrt_trf_quantity as quantity,
      t.mrt_trf_transfer_date as transfer_date,
      b1.mrt_bas_name as from_base_name, 
      b2.mrt_bas_name as to_base_name, 
      e.mrt_eqt_name as equipment_name,
      u.mrt_usr_username as created_by_name
    FROM mrt_transfers t
    JOIN mrt_bases b1 ON t.mrt_trf_from_bas_id = b1.mrt_bas_id
    JOIN mrt_bases b2 ON t.mrt_trf_to_bas_id = b2.mrt_bas_id
    JOIN mrt_equipment_types e ON t.mrt_eqt_id = e.mrt_eqt_id
    JOIN mrt_users u ON t.mrt_usr_id = u.mrt_usr_id
    WHERE 1=1
  `;

  const params: any[] = [];

  if (filters.baseId) {
    query += ' AND (t.mrt_trf_from_bas_id = ? OR t.mrt_trf_to_bas_id = ?)';
    params.push(filters.baseId, filters.baseId);
  }

  if (filters.equipmentTypeId) {
    query += ' AND t.mrt_eqt_id = ?';
    params.push(filters.equipmentTypeId);
  }

  if (filters.startDate && filters.endDate) {
    query += ' AND t.mrt_trf_transfer_date BETWEEN ? AND ?';
    params.push(filters.startDate, filters.endDate);
  }

  query += ' ORDER BY t.mrt_trf_transfer_date DESC';

  const [rows] = await pool.query(query, params);
  return rows;
};

export const getTransfersInTotal = async (filters: any) => {
  let query = 'SELECT COALESCE(SUM(mrt_trf_quantity), 0) as total FROM mrt_transfers WHERE 1=1';
  const params: any[] = [];

  if (filters.baseId) {
    query += ' AND mrt_trf_to_bas_id = ?';
    params.push(filters.baseId);
  }

  if (filters.equipmentTypeId) {
    query += ' AND mrt_eqt_id = ?';
    params.push(filters.equipmentTypeId);
  }

  if (filters.startDate && filters.endDate) {
    query += ' AND mrt_trf_transfer_date BETWEEN ? AND ?';
    params.push(filters.startDate, filters.endDate);
  }

  const [rows]: any = await pool.query(query, params);
  return rows[0].total;
};

export const getTransfersOutTotal = async (filters: any) => {
  let query = 'SELECT COALESCE(SUM(mrt_trf_quantity), 0) as total FROM mrt_transfers WHERE 1=1';
  const params: any[] = [];

  if (filters.baseId) {
    query += ' AND mrt_trf_from_bas_id = ?';
    params.push(filters.baseId);
  }

  if (filters.equipmentTypeId) {
    query += ' AND mrt_eqt_id = ?';
    params.push(filters.equipmentTypeId);
  }

  if (filters.startDate && filters.endDate) {
    query += ' AND mrt_trf_transfer_date BETWEEN ? AND ?';
    params.push(filters.startDate, filters.endDate);
  }

  const [rows]: any = await pool.query(query, params);
  return rows[0].total;
};
