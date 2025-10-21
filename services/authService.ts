// This is a mock authentication service that uses localStorage to simulate a database.
import { User } from '../types';

const USERS_DB_KEY = 'arcadx_users';
const CURRENT_USER_KEY = 'arcadx_current_user';

// Initialize with a default user if the DB is empty
const getMockUsers = (): Record<string, any> => {
    const usersJSON = localStorage.getItem(USERS_DB_KEY);
    if (usersJSON) return JSON.parse(usersJSON);

    const defaultUsers = {
        'playerone': { username: 'PlayerOne', email: 'player@one.com', password: 'password' }
    };
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(defaultUsers));
    return defaultUsers;
};

export const login = async (username: string, pass: string): Promise<{ success: boolean; user?: User; message?: string }> => {
  console.log('Attempting login for:', username);
  await new Promise(res => setTimeout(res, 500));

  const users = getMockUsers();
  const userData = users[username.toLowerCase()];

  if (userData && userData.password === pass) {
    const user: User = { username: userData.username, email: userData.email };
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    return { success: true, user };
  }

  return { success: false, message: 'Invalid username or password.' };
};

export const signup = async (username: string, email: string, pass: string): Promise<{ success: boolean; user?: User, message?: string }> => {
  console.log('Attempting signup for:', username, email);
  await new Promise(res => setTimeout(res, 500));

  const users = getMockUsers();
  if (users[username.toLowerCase()]) {
    return { success: false, message: 'Username is already taken.' };
  }

  users[username.toLowerCase()] = { username, email, password: pass };
  localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
  
  const user: User = { username, email };
  return { success: true, user };
};

export const logout = (): void => {
  console.log('Logging out');
  localStorage.removeItem(CURRENT_USER_KEY);
};

export const getCurrentUser = (): User | null => {
    try {
        const userJSON = localStorage.getItem(CURRENT_USER_KEY);
        return userJSON ? JSON.parse(userJSON) : null;
    } catch (error) {
        console.error("Error getting current user:", error);
        return null;
    }
};

export const signInWithGoogle = async (): Promise<{ success: boolean; user?: User; message?: string }> => {
  console.log('Signing in with Google...');
  await new Promise(res => setTimeout(res, 500));
  
  const users = getMockUsers();
  const googleUsername = 'GoogleUser';
  
  if (!users[googleUsername.toLowerCase()]) {
    // If user doesn't exist, create them (simulating first-time social sign-up)
    users[googleUsername.toLowerCase()] = { username: googleUsername, email: 'google.user@example.com', password: 'social_login' };
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
  }
  
  const user: User = { username: users[googleUsername.toLowerCase()].username, email: users[googleUsername.toLowerCase()].email };
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  
  return { success: true, user };
};

export const signInWithApple = async (): Promise<{ success: boolean; user?: User; message?: string }> => {
  console.log('Signing in with Apple...');
  await new Promise(res => setTimeout(res, 500));
  
  const users = getMockUsers();
  const appleUsername = 'AppleUser';
  
  if (!users[appleUsername.toLowerCase()]) {
    // If user doesn't exist, create them
    users[appleUsername.toLowerCase()] = { username: appleUsername, email: 'apple.user@example.com', password: 'social_login' };
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
  }
  
  const user: User = { username: users[appleUsername.toLowerCase()].username, email: users[appleUsername.toLowerCase()].email };
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));

  return { success: true, user };
};