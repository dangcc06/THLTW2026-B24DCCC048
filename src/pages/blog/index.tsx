import React, { useState, useEffect, useCallback } from 'react';
import { Card, Row, Col, Pagination, Input, Select, Tag as AntTag, Spin } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { debounce } from 'lodash';
import { history } from 'umi';
import { getPosts } from '@/services/blog';
import { Post } from '@/models/blog';

const { Option } = Select;
const { Meta } = Card;

const BlogHome: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(9);
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('');
  const [tags, setTags] = useState<string[]>([]);

  const debouncedFetchPosts = useCallback(
    debounce(async (searchTerm: string, tag: string, page: number) => {
      setLoading(true);
      try {
        const response = await getPosts({
          page,
          pageSize,
          search: searchTerm,
          tag,
        });
        setPosts(response.data);
        setTotal(response.total);

        
        const allTags = response.data.flatMap(post => post.tags.map(tag => tag.name));
        setTags([...new Set(allTags)]);
      } catch (error) {
        console.error('Failed to fetch posts:', error);
      } finally {
        setLoading(false);
      }
    }, 300),
    [pageSize]
  );

  useEffect(() => {
    debouncedFetchPosts(search, selectedTag, currentPage);
  }, [search, selectedTag, currentPage, debouncedFetchPosts]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleTagFilter = (tag: string) => {
    setSelectedTag(tag === selectedTag ? '' : tag);
    setCurrentPage(1);
  };

  const handlePostClick = (slug: string) => {
    history.push(`/blog/${slug}`);
  };

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ marginBottom: '24px', display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Input
          placeholder="Tìm kiếm bài viết..."
          prefix={<SearchOutlined />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 300 }}
        />
        <Select
          placeholder="Lọc theo thẻ"
          value={selectedTag}
          onChange={setSelectedTag}
          style={{ width: 200 }}
          allowClear
        >
          {tags.map(tag => (
            <Option key={tag} value={tag}>{tag}</Option>
          ))}
        </Select>
      </div>

      <div style={{ marginBottom: '16px' }}>
        {tags.map(tag => (
          <AntTag
            key={tag}
            color={selectedTag === tag ? 'blue' : 'default'}
            style={{ cursor: 'pointer', marginBottom: '8px' }}
            onClick={() => handleTagFilter(tag)}
          >
            {tag}
          </AntTag>
        ))}
      </div>

      <Spin spinning={loading}>
        <Row gutter={[16, 16]}>
          {posts.map(post => (
            <Col key={post.id} xs={24} sm={12} md={8}>
              <Card
                hoverable
                cover={
                  post.coverImage ? (
                    <img alt={post.title} src={post.coverImage} style={{ height: 200, objectFit: 'cover' }} />
                  ) : null
                }
                onClick={() => handlePostClick(post.slug)}
              >
                <Meta
                  title={post.title}
                  description={
                    <div>
                      <p>{post.excerpt}</p>
                      <div style={{ marginTop: '8px' }}>
                        <small style={{ color: '#666' }}>
                          {post.author} • {post.publishedAt} • {post.viewCount} lượt xem
                        </small>
                      </div>
                      <div style={{ marginTop: '8px' }}>
                        {post.tags.map(tag => (
                          <AntTag key={tag.id}>{tag.name}</AntTag>
                        ))}
                      </div>
                    </div>
                  }
                />
              </Card>
            </Col>
          ))}
        </Row>
      </Spin>

      <div style={{ textAlign: 'center', marginTop: '24px' }}>
        <Pagination
          current={currentPage}
          pageSize={pageSize}
          total={total}
          onChange={handlePageChange}
          showSizeChanger={false}
        />
      </div>
    </div>
  );
};

export default BlogHome;