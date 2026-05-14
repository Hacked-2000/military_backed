import pool from '../config/database.js';

export const createAssignment = async (baseId: number, equipmentTypeId: number, quantity: number, assignedTo: string, assignmentDate: string, userId: number) => {
  const [result]: any = await pool.query(
    'INSERT INTO mrt_assignments (mrt_bas_id, mrt_eqt_id, mrt_asg_quantity, mrt_asg_assigned_to, mrt_asg_assignment_date, mrt_usr_id) VALUES (?, ?, ?, ?, ?, ?)',
    [baseId, equipmentTypeId, quantity, assignedTo, assignmentDate, userId]
  );
  return result.insertId;
};

export const getAssignments = async (filters: any) => {
  let query = `
    SELECT 
      a.mrt_asg_id as id,
      a.mrt_asg_quantity as quantity,
      a.mrt_asg_assigned_to as assigned_to,
      a.mrt_asg_assignment_date as assignment_date,
      b.mrt_bas_name as base_name,
      e.mrt_eqt_name as equipment_name,
      u.mrt_usr_username as created_by_name
    FROM mrt_assignments a
    JOIN mrt_bases b ON a.mrt_bas_id = b.mrt_bas_id
    JOIN mrt_equipment_types e ON a.mrt_eqt_id = e.mrt_eqt_id
    JOIN mrt_users u ON a.mrt_usr_id = u.mrt_usr_id
    WHERE 1=1
  `;

  const params: any[] = [];

  if (filters.baseId) {
    query += ' AND a.mrt_bas_id = ?';
    params.push(filters.baseId);
  }

  if (filters.equipmentTypeId) {
    query += ' AND a.mrt_eqt_id = ?';
    params.push(filters.equipmentTypeId);
  }

  if (filters.startDate && filters.endDate) {
    query += ' AND a.mrt_asg_assignment_date BETWEEN ? AND ?';
    params.push(filters.startDate, filters.endDate);
  }

  query += ' ORDER BY a.mrt_asg_assignment_date DESC';

  const [rows] = await pool.query(query, params);
  return rows;
};

export const getAssignmentsTotal = async (filters: any) => {
  let query = 'SELECT COALESCE(SUM(mrt_asg_quantity), 0) as total FROM mrt_assignments WHERE 1=1';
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
    query += ' AND mrt_asg_assignment_date BETWEEN ? AND ?';
    params.push(filters.startDate, filters.endDate);
  }

  const [rows]: any = await pool.query(query, params);
  return rows[0].total;
};
