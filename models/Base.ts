import pool from '../config/database.js';

export const getAllBases = async () => {
  const [rows] = await pool.query(
    'SELECT mrt_bas_id as id, mrt_bas_name as name, mrt_bas_location as location FROM mrt_bases ORDER BY mrt_bas_name'
  );
  return rows;
};
