import { StorageService } from './storage';
import { MOCK_USER } from '@/components/common/constants/mockData';
import { AuthResponse, User, ApiError } from '@/types';

export class AuthService {
  private static readonly TOKEN_KEY = 'auth_token';
  private static readonly USER_KEY = 'user_data';

  static async login(username: string, password: string): Promise<AuthResponse> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const validCredentials =
          username === 'Gustavo.Lopes@example.com' &&
          password === '123';

        if (validCredentials) {
          const token = `fake_jwt_token_${Date.now()}`;
          resolve({
            token,
            user: MOCK_USER
          });
        } else {
          const error: ApiError = {
            message: 'Credenciais inválidas. Use Gustavo.Lopes@example.com/123 para testar.'
          };
          reject(error);
        }
      }, 1500);
    });
  }

  static async getUserToken(): Promise<string | null> {
    try {
      return await StorageService.getItem(AuthService.TOKEN_KEY);
    } catch (error) {
      return null;
    }
  }

  static async getUserData(): Promise<User | null> {
    try {
      const userData = await StorageService.getItem(AuthService.USER_KEY);
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      return null;
    }
  }

  static async saveUserData(token: string, user: User): Promise<void> {
    try {
      await Promise.all([
        StorageService.setItem(AuthService.TOKEN_KEY, token),
        StorageService.setItem(AuthService.USER_KEY, JSON.stringify(user))
      ]);
    } catch (error) {
      throw error;
    }
  }

  static async logout(): Promise<void> {
    try {
      await Promise.all([
        StorageService.removeItem(AuthService.TOKEN_KEY),
        StorageService.removeItem(AuthService.USER_KEY)
      ]);
    } catch (error) {
      throw error;
    }
  }

  static async isAuthenticated(): Promise<boolean> {
    try {
      const token = await AuthService.getUserToken();
      const userData = await AuthService.getUserData();
      return !!(token && userData);
    } catch (error) {
      return false;
    }
  }
}