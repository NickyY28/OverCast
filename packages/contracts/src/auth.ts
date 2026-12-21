export type Role = 'fan' | 'admin';
export type Login = { email: string; password: string };
export type Signup = Login & { name: string };
export type AuthResponse = {
  token: string;
  user: { id: string; name: string; email: string; role: Role };
};
