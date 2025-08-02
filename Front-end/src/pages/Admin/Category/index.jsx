import { Button, Form, Image, Input, message, Space, Table } from "antd";
import { useEffect, useState } from "react";
import { createCategory, editCategory, getAllCategory } from "../../../components/services/Client/categoryService";
import axios from "axios";
import { messageSuccess } from "../../../components/UI/message";
import DeteteCategory from "./deleteCategory";
import CategoryModalForm from "../../../components/Form/categoryModalForm";
import { hasPermission } from "../../../components/utils/hasPermission";
import { useUser } from "../../../components/contexts/userContext";

function Category() {
  const [categories, setCategory] = useState([]);
  const [form] = Form.useForm();
  const [reload, setIsReload] = useState(false);
  const [api, contextHolder] = message.useMessage();
  const [modalVisible, setModalVisible] = useState(false); //Trạng thái đóng mở của modal
  const [modalMode, setModalMode] = useState("create"); //Đặt tên modal đó là gì
  const [selectedCategory, setSelectedCategory] = useState(null); // Giá trị của modal
  const [permission, setPermission] = useState([]);

  const { role } = useUser();

  useEffect(() => {
    const fetchApi = async () => {
      const result = await getAllCategory();
      setCategory(result.categories);
      if (role?.permission) {
        setPermission(role.permission);
      }
    }
    fetchApi();

  }, [reload, permission]);

  const columns = [
    {
      title: "Số thứ tự",
      render: (text, record, index) => <span>{index + 1}</span>
    },
    {
      title: "Tên danh mục",
      dataIndex: "name",
      key: "name"
    },
    {
      title: "Ảnh",
      key: "image",
      dataIndex: "image",
      render: text => {
        return <Image src={text} width={100} />
      }
    },
    {
      title: "Mô tả",
      dataIndex: "description",
      key: "description"
    },
    {
      title: "Hành động",
      render: (record) => {
        return (
          <>
            <Space>
              {hasPermission(permission, "products-category_edit") && (
                <Button type="text" style={{ background: "#B89706", color: "white" }} onClick={() => handleOpenEditModal(record)}>Sửa</Button>
              )}
              {hasPermission(permission, "products-category_delete") && (
                <DeteteCategory record={record} onMessage={handleMessage} />
              )}
            </Space>
          </>
        )

      }
    }
  ];

  const handleMessage = (message) => {
    messageSuccess(api, message);
    setIsReload(!reload);
  };
  const handleOpenCreateModal = () => {
    setModalMode("create");
    setSelectedCategory(null);
    setModalVisible(true);

  }
  const handleOpenEditModal = (record) => {
    setModalMode("edit");
    setSelectedCategory(record);
    setModalVisible(true);

  }


  const handleModalSubmit = async (id, values) => {
    const dataNew = { ...values };

    // Trường hợp có ảnh mới
    if (values.image && values.image.length > 0 && values.image[0].originFileObj) {
      const file = values.image[0].originFileObj;
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "ImagesFood");
      formData.append("cloud_name", "dvy8r50mr");

      const res = await axios.post("https://api.cloudinary.com/v1_1/dvy8r50mr/image/upload", formData);
      dataNew.image = res.data.secure_url;
    } else {
      // Nếu không có ảnh mới => giữ ảnh cũ
      dataNew.image = selectedRole?.image || "";
    }

    let result;
    if (modalMode === "edit") {
      result = await editCategory(id, dataNew);
    } else {
      result = await createCategory(dataNew);
    }

    if (result?.code === 200) {
      setModalVisible(false);
      setIsReload(!reload);
      messageSuccess(api, result.message);
    }
  };


  return (
    <>
      {hasPermission(permission, "products-category_view") ? (
        <>
          {contextHolder}
          <div className="category-header" style={{ display: "flex", justifyContent: "space-between", padding: "20px" }}>
            <h1>Quản lý danh mục</h1>
            {hasPermission(permission, "products-category_create") && (
              <Button type="primary" onClick={handleOpenCreateModal}>+ Thêm</Button>
            )}
          </div>

          <CategoryModalForm
            visible={modalVisible}
            mode={modalMode}
            initialData={selectedCategory}
            onCancel={() => setModalVisible(false)}
            onSubmit={handleModalSubmit}
          />

          <Table columns={columns} dataSource={categories} rowKey={"_id"} />
        </>
      ) : (
        <span>Bạn không thuộc quyền hạn truy cập</span>
      )}

    </>
  )
}
export default Category;