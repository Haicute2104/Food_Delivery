import { Layout } from 'antd';

const { Footer } = Layout;

function FooterAdmin() {
  return (
    <Footer style={{ textAlign: 'center' }}>
      Ant Design ©{new Date().getFullYear()} Created by Hải cutee (^-^)
    </Footer>
  );
}

export default FooterAdmin;
