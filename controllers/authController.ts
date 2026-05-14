import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import * as User from '../models/User.js';

export const login = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    const user = await User.findByUsername(username);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isValid = password === user.mrt_usr_password;
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.mrt_usr_id, username: user.mrt_usr_username, role: user.mrt_usr_role, baseId: user.mrt_bas_id },
      process.env.JWT_SECRET!,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: {
        id: user.mrt_usr_id,
        username: user.mrt_usr_username,
        role: user.mrt_usr_role,
        baseId: user.mrt_bas_id
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
};

export const register = async (req: Request, res: Response) => {
  try {
    const { username, password, role, baseId } = req.body;

    const existing = await User.findByUsername(username);
    if (existing) {
      return res.status(400).json({ error: 'Username already exists' });
    }

    const userId = await User.createUser(username, password, role, baseId);
    res.status(201).json({ id: userId, message: 'User created successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
};
