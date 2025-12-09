export type Highlight = {
  id: string;
  musicId: number;
  day: number;
  userId: number;
  createdAt: string;
  user: {
    id: number;
    username: string;
  };
};
