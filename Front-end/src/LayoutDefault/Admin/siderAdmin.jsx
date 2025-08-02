import { Layout, Menu } from 'antd';
import {
  InfoCircleOutlined,
  UploadOutlined,
  UserOutlined,
  VideoCameraOutlined,
} from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { MdPermContactCalendar } from "react-icons/md";
import { FaPersonBreastfeeding } from "react-icons/fa6";
import { useUser } from '../../components/contexts/userContext';
import { hasPermission } from '../../components/utils/hasPermission';

const { Sider } = Layout;

function SiderAdmin({ collapsed }) {
  const { role } = useUser();
  const items = [{
    key: '1',
    icon: <UserOutlined />,
    label: <Link to={'/admin/dashboard'}>Trang chủ</Link>,
  },];
  if (role?.permission && hasPermission(role.permission, "products_view")) {
    items.push(
      {
        key: '2',
        icon: <VideoCameraOutlined />,
        label: <Link to={'/admin/product'}>Quản lý sản phẩm</Link>,
      },
    )
  }
  if (role?.permission && hasPermission(role.permission, "products-category_view")) {
    items.push(
      {
        key: '3',
        icon: <UploadOutlined />,
        label: <Link to={'/admin/category'}>Quản lý danh mục</Link>,
      },
    )
  }
  if (role?.permission && hasPermission(role.permission, "accounts_view")) {
    items.push(
      {
        key: '4',
        icon: <InfoCircleOutlined />,
        label: <Link to={'/admin/account'}>Quản lý tài khoản</Link>,
      },
    )
  }
  if (role?.permission && hasPermission(role.permission, "roles_view")) {
    items.push(
      {
        key: '5',
        icon: <MdPermContactCalendar />,
        label: <Link to={'/admin/roles'}>Nhóm quyền</Link>,
      },
    )
  }
  if (role?.permission && hasPermission(role.permission, "roles_permissions")) {
    items.push(
      {
        key: '6',
        icon: <FaPersonBreastfeeding />,
        label: <Link to={'/admin/roles/permission'}>Phân quyền</Link>,
      },
    )
  }


  return (
    <Sider trigger={null} collapsible collapsed={collapsed}>
      <div className="demo-logo-vertical" />
      <Menu
        theme="dark"
        mode="inline"
        defaultSelectedKeys={['1']}
        items={items}
        style={{ fontSize: "16px" }}
      />
    </Sider>
  );
}

export default SiderAdmin;
