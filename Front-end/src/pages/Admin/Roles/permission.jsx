import { useEffect, useState } from "react";
import { Table, Checkbox, Button, message, Tooltip } from "antd";
import { getAllRoles, permissionRole } from "../../../components/services/Admin/roleService";
import { messageSuccess } from "../../../components/UI/message";
import { useGlobal } from "../../../components/contexts/globalContext";
import { useUser } from "../../../components/contexts/userContext";
import { getInfoAdmin } from "../../../components/services/Admin/accountService";
import { hasPermission } from "../../../components/utils/hasPermission";

//Các quyền
const permissionList = [
  { key: 'section-products-category', name: <b>Danh mục sản phẩm</b>, isSection: true },
  { key: 'products-category_view', name: 'Xem' },
  { key: 'products-category_create', name: 'Thêm mới' },
  { key: 'products-category_edit', name: 'Chỉnh sửa' },
  { key: 'products-category_delete', name: 'Xóa' },
  { key: 'section-products', name: <b>Sản phẩm</b>, isSection: true },
  { key: 'products_view', name: 'Xem' },
  { key: 'products_create', name: 'Thêm mới' },
  { key: 'products_edit', name: 'Chỉnh sửa' },
  { key: 'products_status', name: 'Chỉnh sửa trạng thái' },
  { key: 'products_delete', name: 'Xóa' },
  { key: 'section-roles', name: <b>Nhóm quyền</b>, isSection: true },
  { key: 'roles_view', name: 'Xem' },
  { key: 'roles_create', name: 'Thêm mới' },
  { key: 'roles_edit', name: 'Chỉnh sửa' },
  { key: 'roles_delete', name: 'Xóa' },
  { key: 'roles_permissions', name: 'Phân quyền' },
  { key: 'section-accounts', name: <b>Tài khoản</b>, isSection: true },
  { key: 'accounts_view', name: 'Xem' },
  { key: 'accounts_create', name: 'Thêm mới' },
  { key: 'accounts_edit', name: 'Chỉnh sửa' },
  { key: 'accounts_delete', name: 'Xóa' },
];

const allPermissionKeys = permissionList.filter(item => !item.isSection).map(item => item.key);

function Permission() {
  const [roles, setRoles] = useState([]); //Quản lý các chức vụ
  const [permissions, setPermissions] = useState({}); //Quản lý các quyền
  const [permission, setPermission] = useState([]); //Quản lý các quyền

  const [loading, setLoading] = useState(false);
  const [api, contextHolder] = message.useMessage();
  const [ready, setReady] = useState(false);
  const { login, role } = useUser(); //lấy login để gọi lại UserContext

  const { triggerReload } = useGlobal(); //Gọi context để reload 

  useEffect(() => {
    const fetchApi = async () => {
      const result = await getAllRoles();
      if (result?.roles) {
        setRoles(result.roles);
        const initialPermissions = {};
        result.roles.forEach(role => {
          initialPermissions[role._id] = role.permission || [];
        });
        setPermissions(initialPermissions);
        setReady(true);
        setPermission(role.permission)
      }
    };
    fetchApi();

  }, [permission]);





  const handleCheckboxChange = (roleId, permissionKey, checked) => {
    setPermissions(prev => {
      const current = prev[roleId] ? [...prev[roleId]] : [];
      if (checked && !current.includes(permissionKey)) {
        current.push(permissionKey);
      } else if (!checked) {
        const index = current.indexOf(permissionKey);
        if (index > -1) current.splice(index, 1);
      }
      return { ...prev, [roleId]: current };
    });
  };

  const handleSelectAllForRole = (roleId, checked) => {
    setPermissions(prev => ({
      ...prev,
      [roleId]: checked ? [...allPermissionKeys] : [],
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    const dataToSubmit = {
      permissions: Object.keys(permissions).map(roleId => ({
        id: roleId,
        permissions: permissions[roleId]
      }))
    };
    try {
      const result = await permissionRole(dataToSubmit);
      if (result.code === 200) {
        messageSuccess(api, result.message);
        const newInfoUser = await getInfoAdmin();
        if (newInfoUser.code === 200) {
          login(newInfoUser.user, newInfoUser.role);
        }
        triggerReload();
      }
    } catch (err) {
      message.error("Có lỗi khi gửi dữ liệu!");
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: "Tính năng",
      dataIndex: "name",
      key: "name",
      render: (text, record) => {
        if (record.isSection) {
          return {
            props: { colSpan: roles.length + 1 },
            children: <span style={{ fontWeight: "bold", background: "#f5f5f5", padding: "6px 12px", display: "block" }}>{text}</span>
          };
        }
        return text;
      }
    },
    ...roles.map(role => {
      const checkedCount = permissions[role._id]?.length || 0;
      const isAllChecked = checkedCount === allPermissionKeys.length;
      const isIndeterminate = checkedCount > 0 && !isAllChecked;

      return {
        title: (
          <div style={{ textAlign: 'center' }}>
            {role.title}
            <br />
            <Checkbox
              checked={isAllChecked}
              indeterminate={isIndeterminate}
              onChange={(e) => handleSelectAllForRole(role._id, e.target.checked)}
            />
            <div style={{ fontSize: 11 }}>{checkedCount}/{allPermissionKeys.length} quyền</div>
          </div>
        ),
        dataIndex: role._id,
        key: role._id,
        align: 'center',
        render: (text, record) => {
          if (record.isSection) return { props: { colSpan: 0 } };
          return (
            <Tooltip title={record.key}>
              <Checkbox
                checked={permissions[role._id]?.includes(record.key)}
                onChange={(e) => handleCheckboxChange(role._id, record.key, e.target.checked)}
              />
            </Tooltip>
          );
        }
      };
    })
  ];

  // console.log(permissions)

  return (
    <>
      {hasPermission(permission, "roles_permissions") ? (
        <>
          {contextHolder}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h1>Phân quyền</h1>
            <Button type="primary" onClick={handleSubmit} loading={loading}>Cập nhật</Button>
          </div>

          {ready ? (
            <Table
              columns={columns}
              dataSource={permissionList}
              rowKey="key"
              bordered
              pagination={false}
              size="small"
            />
          ) : (
            <p>Đang tải dữ liệu phân quyền...</p>
          )}
        </>
      ) : (
        <span>Bạn không thuộc hạn chế truy cập</span>
      )}

    </>
  );
}

export default Permission;
