import { useState } from 'react';
import { Layout } from 'antd';
import SiderAdmin from './siderAdmin'
import HeaderAdmin from './headerAdmin';
import MainAdmin from './mainAdmin';
import FooterAdmin from './footerAdmin';

function LayoutDefaultAdmin() {
  const [collapsed, setCollapsed] = useState(false);

  const toggle = () => {
    setCollapsed(!collapsed);
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <SiderAdmin collapsed={collapsed} />
      <Layout>
        <HeaderAdmin collapsed={collapsed} toggle={toggle} />
        <MainAdmin />
        <FooterAdmin />
      </Layout>
    </Layout>
  );
}

export default LayoutDefaultAdmin;
