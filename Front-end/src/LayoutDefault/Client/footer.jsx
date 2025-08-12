import { Row, Col, Typography, Space, Divider } from 'antd';
import { InstagramOutlined, TwitterOutlined, FacebookOutlined } from '@ant-design/icons';
import { Footer } from 'antd/es/layout/layout';

const styles = {
  footer: {
    backgroundColor: '#000',
    color: 'white',
    padding: '80px 60px 40px 60px',
  },
  columnTitle: {
    color: 'white',
    marginBottom: '20px',
  },
  link: {
    color: '#a7a7a7',
    display: 'block',
    marginBottom: '15px',
  },
  socialIconContainer: {
    backgroundColor: '#222326',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
  },
  socialIcon: {
    color: 'white',
    fontSize: '18px',
  },
  copyright: {
    color: '#a7a7a7',
    marginTop: '40px',
  }
};

function Footerr(){
  const footerColumns = {
    company: {
      title: "Công ty",
      links: ["Giới thiệu", "Việc làm", "For the Record"]
    },
    communities: {
      title: "Cộng đồng",
      links: ["Dành cho các Nghệ sĩ", "Nhà phát triển", "Quảng cáo", "Nhà đầu tư", "Nhà cung cấp"]
    },
    usefulLinks: {
      title: "Liên kết hữu ích",
      links: ['Hỗ trợ', 'Ứng dụng Di động Miễn phí']
    },
    spotifyPlans: {
      title: 'Các gói của Spotify',
      links: ['Premium Individual', 'Premium Student', 'Spotify Free'],
    },
  };

  const { Title } = Typography;
  return(
    <>
      <Footer style={styles.footer}>
      <Row gutter={[48, 48]}>
        {Object.values(footerColumns).map((col, index) => (
          <Col xs={24} sm={12} md={5} key={index}>
            <Title level={5} style={styles.columnTitle}>{col.title}</Title>
            {col.links.map(link => (
              <a href="#" key={link} style={styles.link}>{link}</a>
            ))}
          </Col>
        ))}

        <Col xs={24} sm={24} md={4}>
          <Space size="large" style={{ float: 'right' }}>
            <div style={styles.socialIconContainer}>
              <InstagramOutlined style={styles.socialIcon} />
            </div>
            <div style={styles.socialIconContainer}>
              <TwitterOutlined style={styles.socialIcon} />
            </div>
            <div style={styles.socialIconContainer}>
              <FacebookOutlined style={styles.socialIcon} />
            </div>
          </Space>
        </Col>
      </Row>

      <Divider style={{ backgroundColor: '#292929', margin: '60px 0 20px 0' }} />

      <Row>
        <Col>
          <span style={styles.copyright}>© 2025 Spotify Hải cuteee(^-^)</span>
        </Col>
      </Row>
    </Footer>
    </>
  )
}
export default Footerr;

