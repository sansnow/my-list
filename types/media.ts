export type MediaType = "anime" | "movie" | "game" | "book";

export type StatusType =
  "planned" | "in_progress" | "completed" | "on_hold" | "dropped";

export interface Media {
  id: string;
  type: MediaType;
  title: string;
  description?: string;
  coverUrl: string;
  releaseYear?: number;
  status: StatusType;
}

export interface SupabaseMedia {
  id: string,
  user_id: string,
  external_id: string,
  type: MediaType,
  title: string,
  description: string,
  cover_url: string,
  release_year: string,
  status: StatusType,
  progress: number,
  created_at: string,
}

export type RawAnimeApiData = {
  title: string;
  description: string;
  id: number;
  coverUrl: string;
  releaseYear: number;
};

export interface SearchMedia {
  id: string;
  type: MediaType;
  title: string;
  description?: string | null;
  coverUrl?: string | null;
  releaseYear?: number | null;
}

export interface MoviesSearchMedia {
  id: string;
  type: MediaType;
  title: string;
  coverUrl?: string | null;
  releaseYear?: number | null;
}