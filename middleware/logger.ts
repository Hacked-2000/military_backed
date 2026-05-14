import { Request, Response, NextFunction } from 'express';
import pool from '../config/database.js';

export const auditLogger = async (req: Request, res: Response, next: NextFunction) => {
  const originalSend = res.json;

  res.json = function (data: any) {
    if (req.user && res.statusCode >= 200 && res.statusCode < 300) {
      const action = `${req.method} ${req.path}`;
      const tableName = req.path.split('/')[2] || 'unknown';
      const recordId = data?.id || null;
      const details = JSON.stringify({ body: req.body, params: req.params });

      pool.query(
        'INSERT INTO mrt_audit_logs (mrt_usr_id, mrt_aud_action, mrt_aud_table_name, mrt_aud_record_id, mrt_aud_details) VALUES (?, ?, ?, ?, ?)',
        [req.user.id, action, tableName, recordId, details]
      ).catch(err => console.error('Audit log error:', err));
    }

    return originalSend.call(this, data);
  };

  next();
};
