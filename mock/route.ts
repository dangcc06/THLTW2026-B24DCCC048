import { mockPosts, mockTags } from './blog';

export default {
  '/api/auth_routes': {
    '/form/advanced-form': { authority: ['admin', 'user'] },
  },
  'GET /api/blog/posts': (req: any, res: any) => {
    const { page = 1, pageSize = 9, search = '', tag = '', status = '' } = req.query;
    let filteredPosts = mockPosts;

    if (search) {
      filteredPosts = filteredPosts.filter(post =>
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.content.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (tag) {
      filteredPosts = filteredPosts.filter(post =>
        post.tags.some(t => t.name === tag)
      );
    }

    if (status) {
      filteredPosts = filteredPosts.filter(post => post.status === status);
    }

    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

    res.send({
      data: paginatedPosts,
      total: filteredPosts.length,
    });
  },
  'GET /api/blog/posts/:slug': (req: any, res: any) => {
    const { slug } = req.params;
    const post = mockPosts.find(p => p.slug === slug);
    if (post) {
      
      post.viewCount += 1;
      res.send(post);
    } else {
      res.status(404).send({ error: 'Post not found' });
    }
  },
  'GET /api/blog/posts/related': (req: any, res: any) => {
    const { postId, tags } = req.query;
    const tagList = tags ? tags.split(',') : [];
    const relatedPosts = mockPosts
      .filter(post => post.id !== postId && post.tags.some(tag => tagList.includes(tag.id)))
      .slice(0, 3);
    res.send(relatedPosts);
  },
  'POST /api/blog/posts': (req: any, res: any) => {
    const newPost = {
      id: Date.now().toString(),
      ...req.body,
      author: 'Admin',
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      viewCount: 0,
      tags: req.body.tags.map((tagId: string) => mockTags.find(t => t.id === tagId)).filter(Boolean),
    };
    mockPosts.push(newPost);
    res.send(newPost);
  },
  'PUT /api/blog/posts/:id': (req: any, res: any) => {
    const { id } = req.params;
    const postIndex = mockPosts.findIndex(p => p.id === id);
    if (postIndex !== -1) {
      mockPosts[postIndex] = {
        ...mockPosts[postIndex],
        ...req.body,
        updatedAt: new Date().toISOString().split('T')[0],
        tags: req.body.tags.map((tagId: string) => mockTags.find(t => t.id === tagId)).filter(Boolean),
      };
      res.send(mockPosts[postIndex]);
    } else {
      res.status(404).send({ error: 'Post not found' });
    }
  },
  'DELETE /api/blog/posts/:id': (req: any, res: any) => {
    const { id } = req.params;
    const postIndex = mockPosts.findIndex(p => p.id === id);
    if (postIndex !== -1) {
      mockPosts.splice(postIndex, 1);
      res.send({ success: true });
    } else {
      res.status(404).send({ error: 'Post not found' });
    }
  },
  'GET /api/blog/tags': (req: any, res: any) => {
    // Update post counts
    const tagsWithCount = mockTags.map(tag => ({
      ...tag,
      postCount: mockPosts.filter(post => post.tags.some(t => t.id === tag.id)).length,
    }));
    res.send(tagsWithCount);
  },
  'POST /api/blog/tags': (req: any, res: any) => {
    const newTag = {
      id: Date.now().toString(),
      ...req.body,
      postCount: 0,
    };
    mockTags.push(newTag);
    res.send(newTag);
  },
  'PUT /api/blog/tags/:id': (req: any, res: any) => {
    const { id } = req.params;
    const tagIndex = mockTags.findIndex(t => t.id === id);
    if (tagIndex !== -1) {
      mockTags[tagIndex] = { ...mockTags[tagIndex], ...req.body };
      res.send(mockTags[tagIndex]);
    } else {
      res.status(404).send({ error: 'Tag not found' });
    }
  },
  'DELETE /api/blog/tags/:id': (req: any, res: any) => {
    const { id } = req.params;
    const tagIndex = mockTags.findIndex(t => t.id === id);
    if (tagIndex !== -1) {
      mockTags.splice(tagIndex, 1);
      res.send({ success: true });
    } else {
      res.status(404).send({ error: 'Tag not found' });
    }
  },
};
