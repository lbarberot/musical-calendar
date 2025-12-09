import type { Highlight } from "./Highlight";
import type { Like } from "./Like";

export type Music = {
  id: number;
  title: string;
  youtubeUrl: string;
  comment?: string;
  day: number;
  createdAt: string;
  user: {
    id: number;
    username: string;
  };
  likesCount: number;
  highlightsCount: number;

  likes: Like[];
  highlights: Highlight[];
};

export type CreateMusicPayload = {
  title: string;
  youtubeUrl: string;
  comment?: string;
  day: number;
};

export type UpdateMusicPayload = {
  title?: string;
  youtubeUrl?: string;
  comment?: string;
};
