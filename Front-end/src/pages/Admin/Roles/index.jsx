import { Button, Form, Input, message, Modal, Popconfirm, Space, Table } from "antd";
import { useEffect, useState } from "react";
import { createRole, editRole, getAllRoles } from "../../../components/services/Admin/roleService";
import { messageSuccess } from "../../../components/UI/message";
import DeleteRole from "./deleteRole";
import RoleModalForm from "../../../components/Form/roleModelForm";
import { useUser } from "../../../components/contexts/userContext";
import { hasPermission } from "../../../components/utils/hasPermission";

function Roles() {
  const [roles, setRole] = useState([]);
  const [reload, setIsReload] = useState(false);
  const [api, contextHolder] = message.useMessage();
  const [modalVisible, setModalVisible] = useState(false); //Trạng thái đóng mở của modal
  const [modalMode, setModalMode] = useState("create"); //Đặt tên modal đó là gì
  const [selectedRole, setSelectedRole] = useState(null); // Giá trị của modal
  const [permission, setPermission] = useState([]);

  const { role } = useUser();


  useEffect(() => {
    const fetchApi = async () => {
      const result = await getAllRoles();
      setRole(result.roles);
      setPermission(role.permission)
    };
    fetchApi();
  }, [reload, permission]);

  const columns = [
    {
      title: "Số thứ tự",
      render: (text, record, index) => <span>{index + 1}</span>,
    },
    {
      title: "Tên chức vụ",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Mô tả công việc",
      dataIndex: "description",
      key: "description",
    },
    {
      title: "Hành động",
      render: (record) => (
        <Space>
          {hasPermission(permission, "roles_edit") && (
            <Button style={{ background: "#B89706", color: "white" }} variant="outlined" onClick={() => openEditModal(record)}>
              Sửa
            </Button>
          )}
          {hasPermission(permission, "roles_delete") && (
            <DeleteRole record={record} onMessage={handleMessage} />
          )}

        </Space>
      ),
    },
  ];

  const handleMessage = (msg) => {
    messageSuccess(api, msg);
    setIsReload((prev) => !prev);
  };

  const openCreateModal = async () => {
    setModalMode("create");
    setSelectedRole(null);
    setModalVisible(true);
  }

  const openEditModal = async (record) => {
    setModalVisible(true);
    setModalMode("edit");
    setSelectedRole(record)
  }

  const handleModalSubmit = async (id, values) => {
    let result;
    if (modalMode === "edit") {
      result = await editRole(id, values);
      messageSuccess(api, result.message);
      setIsReload(!reload);
      setModalVisible(false);
    }
    else {
      result = await createRole(values);
      messageSuccess(api, result.message);
      setIsReload(!reload);
      setModalVisible(false);
    }
  }



  return (
    <>
      {hasPermission(permission, "roles_view") ? (
        <>
          {contextHolder}
          <div className="role-header" style={{ display: "flex", justifyContent: "space-between", margin: "20px" }}>
            <h1>Nhóm quyền</h1>
            <Button type="primary" onClick={openCreateModal}>
              + Thêm chức vụ
            </Button>
          </div>

          <RoleModalForm
            visible={modalVisible}
            mode={modalMode}
            initialData={selectedRole}
            onCancel={() => setModalVisible(false)}
            onSubmit={handleModalSubmit}
          />

          <Table columns={columns} dataSource={roles} rowKey="_id" />
        </>
      ) : (
        <span>Bạn không có quyền hạn truy cập</span>
      )}

    </>
  );
}

export default Roles;
