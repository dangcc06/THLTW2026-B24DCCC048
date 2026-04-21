import { request } from 'umi';
import { Post, Tag, CreatePostRequest, UpdatePostRequest, CreateTagRequest, UpdateTagRequest } from '@/models/blog';

export async function getPosts(params?: {
  page?: number;
  pageSize?: number;
  search?: string;
  tag?: string;
  status?: string;
}): Promise<{ data: Post[]; total: number }> {
  return request('/api/blog/posts', {
    method: 'GET',
    params,
  });
}

export async function getPostBySlug(slug: string): Promise<Post> {
  return request(`/api/blog/posts/${slug}`, {
    method: 'GET',
  });
}

export async function getRelatedPosts(postId: string, tags: string[]): Promise<Post[]> {
  return request('/api/blog/posts/related', {
    method: 'GET',
    params: { postId, tags: tags.join(',') },
  });
}

export async function createPost(data: CreatePostRequest): Promise<Post> {
  return request('/api/blog/posts', {
    method: 'POST',
    data,
  });
}

export async function updatePost(data: UpdatePostRequest): Promise<Post> {
  return request(`/api/blog/posts/${data.id}`, {
    method: 'PUT',
    data,
  });
}

export async function deletePost(id: string): Promise<void> {
  return request(`/api/blog/posts/${id}`, {
    method: 'DELETE',
  });
}

export async function getTags(): Promise<Tag[]> {
  return request('/api/blog/tags', {
    method: 'GET',
  });
}

export async function createTag(data: CreateTagRequest): Promise<Tag> {
  return request('/api/blog/tags', {
    method: 'POST',
    data,
  });
}

export async function updateTag(data: UpdateTagRequest): Promise<Tag> {
  return request(`/api/blog/tags/${data.id}`, {
    method: 'PUT',
    data,
  });
}

export async function deleteTag(id: string): Promise<void> {
  return request(`/api/blog/tags/${id}`, {
    method: 'DELETE',
  });
}