export type UserBase = {
  id: number;
  username: string;
  createdAt: string;
};

export type User = UserBase & {
  totalLikesGiven: number;
  totalLikesReceived: number;
  totalHighlightsGiven: number;
  totalHighlightsReceived: number;
};
