import { Button, Form, Input, message, Modal, Popconfirm, Select, Space, Table, Tag } from "antd";
import { useEffect, useState } from "react";
import { createAccount, deleteAccount, editInfoAdmin, getAllAccount } from "../../../components/services/Admin/accountService";
import { getAllRoles } from "../../../components/services/Admin/roleService";
import AccountModalForm from "../../../components/Form/AccountModalForm";
import { messageSuccess } from "../../../components/UI/message";
import { useUser } from "../../../components/contexts/userContext";
import { hasPermission } from "../../../components/utils/hasPermission";

function AccoutManagement() {
  const [accounts, setAccount] = useState([]);
  const [roles, setRole] = useState([]);
  const [form] = Form.useForm();
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [reload, setIsReload] = useState(false);
  const [api, contextHolder] = message.useMessage();
  const [permission, setPermission] = useState();

  const { role } = useUser();

  useEffect(() => {
    const fetchApi = async () => {
      const result = await getAllAccount();
      const result2 = await getAllRoles();
      setAccount(result.accounts);
      setRole(result2.roles);
      setPermission(role.permission);
    };
    fetchApi();
  }, [reload, permission])
  const columns = [
    {
      title: "Số thứ tự",
      render: (text, record, index) => <span>{index + 1}</span>
    },
    {
      title: "Họ và tên",
      dataIndex: "fullName",
      key: "fullName"
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email"
    },
    {
      title: "Số điện thoại",
      dataIndex: "phone",
      key: "phone"
    },
    {
      title: "Chức vụ",
      key: "role_id",
      render: (record) => {
        return (
          <Tag color="green">{record.role_id.title}</Tag>
        )
      }
    },
    {
      title: "Hành động",
      render: (record) => {
        return (
          <>
            <Space>
              {hasPermission(permission, "accounts_edit") && (
                <Button type="text" style={{ background: "#B89706", color: "white" }} onClick={() => handleOpenEditModal(record)}>Sửa</Button>
              )}
              {hasPermission(permission, "accounts_edit") && (
                <Popconfirm
                  title="Bạn có muốn xóa tài khoản này"
                  okText="Xóa"
                  cancelText="Hủy"
                  onConfirm={() => handleDelete(record._id)}
                  onCancel={cancel}
                >
                  <Button type="primary" danger>Xóa</Button>
                </Popconfirm>
              )}
              
            </Space>
          </>
        )
      }
    }
  ]
  const cancel = () => {

  }

  const handleDelete = async (id) => {
    const result = await deleteAccount(id);
    if (result.code === 200) {
      setIsReload(!reload);
      messageSuccess(api, result.message);
    }
  }
  const handleOpenModalCreate = () => {
    setModalMode("create");
    setModalVisible(true);
    setSelectedAccount(null)

  }
  const handleOpenEditModal = (record) => {
    setModalMode("edit");
    setModalVisible(true);
    setSelectedAccount(record)
  }
  const handleModalSubmit = async (id, values) => {
    let result;
    if (modalMode === "edit") {
      result = await editInfoAdmin(id, values)
    }
    else {
      result = await createAccount(values);
    }
    setModalVisible(false)
    form.resetFields();
    setIsReload(!reload);
    messageSuccess(api, result.message);
  }


  return (
    <>
      {hasPermission(permission, "accounts_view") ? (
        <>
          {contextHolder}
          <div className="header-account" style={{ display: "flex", justifyContent: "space-between", padding: "20px" }}>
            <h1>Quản lý tài khoản nhân viên</h1>
            {hasPermission(permission, "accounts_create") && (
              <Button onClick={handleOpenModalCreate} type="primary">+ Thêm tài khoản</Button>
            )}
          </div>
          <Table columns={columns} dataSource={accounts} rowKey={"_id"} />
          <AccountModalForm
            visible={modalVisible}
            onCancel={() => setModalVisible(false)}
            onSubmit={handleModalSubmit}
            mode={modalMode}
            initialData={selectedAccount}
            roles={roles}
          />
        </>
      ) : (
        <span>Bạn không thuộc quyền hạn truy cập</span>
      )}

    </>
  )
}
export default AccoutManagement;