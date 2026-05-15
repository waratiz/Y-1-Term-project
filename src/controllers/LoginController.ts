import { Request, Response } from 'express';
import * as UserService from '../services/UserService';

export const loginPage = (req: Request, res: Response) => {
    res.render('login/login', { error: null });
  }

export const registerPage = (req: Request, res: Response) => {
    res.render('register', { error: null, success: null });
  }

export const register = (req: Request, res: Response) => {
    const { name, email, password, confirmPassword } = req.body;
    if (!name || !email || !password) {
      return res.render('register', { error: 'Please fill in all fields.', success: null });
    }
    if (password !== confirmPassword) {
      return res.render('register', { error: 'Passwords do not match.', success: null });
    }
    if (password.length < 6) {
      return res.render('register', { error: 'Password must be at least 6 characters.', success: null });
    }
    if (UserService.getUserByEmail(email)) {
      return res.render('register', { error: 'An account with this email already exists.', success: null });
    }
    const user = UserService.createUser(name, email, password);
    req.session.user = user;
    res.redirect('/');
  }

export const adminLoginPage = (req: Request, res: Response) => {
    if (req.session.admin) return res.redirect('/admin/dashboard');
    res.render('admin/login', { error: null });
  }

export const adminLogin = (req: Request, res: Response) => {
    const { username, password } = req.body;
    const user = UserService.getUserByUsername(username);
    if (user && user.password === password && user.role === 'admin') {
      req.session.admin = { username: user.username };
      res.redirect('/admin/dashboard');
    } else {
      res.render('admin/login', { error: 'Invalid credentials' });
    }
  }

export const login = (req: Request, res: Response) => {
    const { username, password } = req.body;
    const user = UserService.getUserByUsername(username);
    const userrole = UserService.getUserByUsername(username)?.role;

    if(username == (UserService.getUserByUsername(username)?.username) && password == UserService.getUserByUsername(username)?.password){
    if (userrole == 'admin') {
      req.session.admin = { username: 'admin' };
      res.redirect('/admin/dashboard');
    }else if(userrole == 'customer'){
      req.session.user = user;
      res.redirect('/');
    } else {
      res.redirect('/login');
    }
    }else {
      res.render('Login/login', { error: 'Invalid credentials' });
    }
}

export const logout = (req: Request, res: Response) => {
  if(req.session.user){
    req.session.user = null;
    res.redirect('/');
  }else if(req.session.admin){
    req.session.admin = null;
    res.redirect('/login');
  }
  }