export interface store {
  user: {
    id: number | null;
    username: string | null;
  };
  token: string;
  isAuthenticated: boolean;
  day: number;
  logout: () => void;
}
