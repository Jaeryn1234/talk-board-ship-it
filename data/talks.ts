export interface Talk {
  id: number;
  name: string;
  title: string;
  abstract: string;
  accepted: boolean;
  user_id: string | null;
}
