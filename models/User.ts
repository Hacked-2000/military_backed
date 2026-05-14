import pool from '../config/database.js';
import bcrypt from 'bcryptjs';

export interface User {
  mrt_usr_id: number;
  mrt_usr_username: string;
  mrt_usr_password: string;
  mrt_usr_role: string;
  mrt_bas_id?: number;
}

export const findByUsername = async (username: string) => {
  const [rows]: any = await pool.query('SELECT * FROM mrt_users WHERE mrt_usr_username = ?', [username]);
  return rows[0];
};

export const createUser = async (username: string, password: string, role: string, baseId?: number) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const [result]: any = await pool.query(
    'INSERT INTO mrt_users (mrt_usr_username, mrt_usr_password, mrt_usr_role, mrt_bas_id) VALUES (?, ?, ?, ?)',
    [username, hashedPassword, role, baseId]
  );
  return result.insertId;
};

export const comparePassword = async (password: string, hashedPassword: string) => {
  return bcrypt.compare(password, hashedPassword);
};
