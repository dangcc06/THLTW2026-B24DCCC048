export interface Tag {
  id: string;
  name: string;
  postCount?: number;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  coverImage?: string;
  author: string;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
  status: 'draft' | 'published';
  tags: Tag[];
  viewCount: number;
}

export interface CreatePostRequest {
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  coverImage?: string;
  tags: string[];
  status: 'draft' | 'published';
}

export interface UpdatePostRequest extends CreatePostRequest {
  id: string;
}

export interface CreateTagRequest {
  name: string;
}

export interface UpdateTagRequest extends CreateTagRequest {
  id: string;
}