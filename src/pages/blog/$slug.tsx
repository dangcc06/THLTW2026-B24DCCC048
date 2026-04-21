import React, { useState, useEffect } from 'react';
import { Card, Button, Tag, Spin, Row, Col, Divider } from 'antd';
import { ArrowLeftOutlined, EyeOutlined } from '@ant-design/icons';
import { history, useParams } from 'umi';
import { getPostBySlug, getRelatedPosts } from '@/services/blog';
import { Post } from '@/models/blog';

const PostDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      if (!slug) return;

      setLoading(true);
      try {
        const postData = await getPostBySlug(slug);
        setPost(postData);

        // Fetch related posts
        const tagIds = postData.tags.map(tag => tag.id);
        const related = await getRelatedPosts(postData.id, tagIds);
        setRelatedPosts(related);
      } catch (error) {
        console.error('Failed to fetch post:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug]);

  const handleBack = () => {
    history.push('/blog');
  };

  const handleRelatedPostClick = (postSlug: string) => {
    history.push(`/blog/${postSlug}`);
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!post) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Bài viết không tồn tại</h2>
        <Button onClick={handleBack}>Quay lại</Button>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
      <Button
        icon={<ArrowLeftOutlined />}
        onClick={handleBack}
        style={{ marginBottom: '16px' }}
      >
        Quay lại danh sách
      </Button>

      <Card>
        {post.coverImage && (
          <img
            alt={post.title}
            src={post.coverImage}
            style={{ width: '100%', height: '300px', objectFit: 'cover', marginBottom: '16px' }}
          />
        )}

        <h1>{post.title}</h1>

        <div style={{ marginBottom: '16px', color: '#666' }}>
          <span>Tác giả: {post.author}</span>
          <span style={{ margin: '0 16px' }}>•</span>
          <span>Ngày đăng: {post.publishedAt}</span>
          <span style={{ margin: '0 16px' }}>•</span>
          <span><EyeOutlined /> {post.viewCount} lượt xem</span>
        </div>

        <div style={{ marginBottom: '16px' }}>
          {post.tags.map(tag => (
            <Tag key={tag.id} color="blue">{tag.name}</Tag>
          ))}
        </div>

        <Divider />

        <div
          dangerouslySetInnerHTML={{
            __html: post.content.replace(/\n/g, '<br />')
          }}
          style={{ lineHeight: '1.6' }}
        />
      </Card>

      {relatedPosts.length > 0 && (
        <Card title="Bài viết liên quan" style={{ marginTop: '24px' }}>
          <Row gutter={[16, 16]}>
            {relatedPosts.slice(0, 3).map(relatedPost => (
              <Col key={relatedPost.id} xs={24} sm={8}>
                <Card
                  size="small"
                  hoverable
                  onClick={() => handleRelatedPostClick(relatedPost.slug)}
                >
                  <h4>{relatedPost.title}</h4>
                  <p style={{ color: '#666', fontSize: '12px' }}>{relatedPost.excerpt}</p>
                  <div>
                    {relatedPost.tags.slice(0, 2).map(tag => (
                      <Tag key={tag.id}>{tag.name}</Tag>
                    ))}
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        </Card>
      )}
    </div>
  );
};

export default PostDetail;