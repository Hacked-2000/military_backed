import pool from '../config/database.js';

export const getAllEquipmentTypes = async () => {
  const [rows] = await pool.query(
    'SELECT mrt_eqt_id as id, mrt_eqt_name as name, mrt_eqt_category as category FROM mrt_equipment_types ORDER BY mrt_eqt_category, mrt_eqt_name'
  );
  return rows;
};
