import React from 'react';
import { Card, Avatar, Row, Col, Divider } from 'antd';
import { UserOutlined, MailOutlined,  GithubOutlined, LinkedinOutlined, FacebookOutlined } from '@ant-design/icons';

const About: React.FC = () => {
  const author = {
    name: 'Trần Đình Đăng',
    avatar: 'https://via.placeholder.com/150',
    bio: 'Tôi là một lập trình viên full-stack với niềm đam mê về công nghệ và phát triển phần mềm. Tôi thích chia sẻ kiến thức và kinh nghiệm của mình thông qua blog.',
    skills: ['React', 'TypeScript', 'Node.js', 'Python', 'Docker', 'AWS'],
    email: 'trandangpc06@gmail.com',
    facebook: 'https://www.facebook.com/tran.dinh.dang.048',
    github: 'https://github.com/dangcc06',
    linkedin: 'https://www.linkedin.com/feed/',
  };

  return (
    <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
      <Card>
        <Row gutter={24} align="middle">
          <Col xs={24} sm={8}>
            <Avatar
              size={150}
              src={author.avatar}
              icon={<UserOutlined />}
              style={{ display: 'block', margin: '0 auto' }}
            />
          </Col>
          <Col xs={24} sm={16}>
            <h1>{author.name}</h1>
            <p style={{ fontSize: '16px', lineHeight: '1.6', marginBottom: '16px' }}>
              {author.bio}
            </p>

            <div style={{ marginBottom: '16px' }}>
              <h3>Kỹ năng:</h3>
              <div>
                {author.skills.map(skill => (
                  <span
                    key={skill}
                    style={{
                      display: 'inline-block',
                      background: '#f0f0f0',
                      padding: '4px 8px',
                      margin: '4px 4px 0 0',
                      borderRadius: '4px',
                      fontSize: '12px'
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <Divider />

            <div>
              <h3>Liên hệ:</h3>
              <p><MailOutlined /> {author.email}</p>
              <p><FacebookOutlined/> <a href={author.facebook} target="_blank" rel="noopener noreferrer">{author.facebook}</a></p>
              <p><GithubOutlined /> <a href={author.github} target="_blank" rel="noopener noreferrer">GitHub</a></p>
              <p><LinkedinOutlined /> <a href={author.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></p>
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default About;