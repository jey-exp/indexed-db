export interface Post {
  id: string;
  title: string;
  content: string;
  published: boolean;
  createdAt: Date | string;
  updatedAt: Date | string;
}