import { useEffect, useState } from "react";
import { deleteProduct, getAllListProduct } from "../../../components/services/Client/productService";
import { Button, Image, message, Popconfirm, Space, Table, Tag } from "antd";
import { messageSuccess } from "../../../components/UI/message";
import ChangeStatus from "./changeStatus";
import { Link, useNavigate } from "react-router-dom";
import DeleteProduct from "./deleteProduct";
import { hasPermission } from "../../../components/utils/hasPermission";
import { useUser } from "../../../components/contexts/userContext";
import { useGlobal } from "../../../components/contexts/globalContext";

function ProductManagement() {
  const [products, setProducts] = useState([]);
  const [api, contextHolder] = message.useMessage();
  const [reload, setReload] = useState(false);
  const navigate = useNavigate();
  const [permission, setPermission] = useState([]);

  const { reloadFlag } = useGlobal();

  const { role } = useUser();
  // console.log(role);

  useEffect(() => {
    const fetchApi = async () => {
      const result = await getAllListProduct();
      setProducts(result.products);
    }
    fetchApi();
    if (role?.permission) {
      setPermission(role.permission);
    }
  }, [reload, permission, reloadFlag]);

  const columns = [
    {
      title: "Số thứ tự",
      render: (text, record, index) => <span>{index + 1}</span>
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: "Hình ảnh",
      dataIndex: "images",
      render: text => {
        if (Array.isArray(text) && text.length > 0) {
          return (
            <Image
              src={text[0]}
              alt="Product Image"
              style={{ width: 100, height: 100, objectFit: 'cover' }}
            />
          );
        }
        return (
          <img
            src="placeholder-image-url.jpg"
            alt="No Image"
            style={{ width: 100, height: 100 }}
          />
        );
      }
    },
    {
      title: "Giá",
      dataIndex: "price",
      key: 'price'
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      render: (text, record) => {
        return hasPermission(permission, "products_status") ? (
          <ChangeStatus
            text={text}
            record={record}
            onMessage={handleMessage}
          />
        )
        :(
          <>
            <Tag color={text === "active" ? "green" : "red"}>{text}</Tag>
          </>
        )
      }

    },
    {
      title: "Số lượng",
      dataIndex: "stock",
      key: "stock",
    },
    {
      title: "Hành động",
      render: (record) => (
        <>
          <Space>
            <Link to={`detail/${record._id}`}>
              <Button type="primary">Chi tiết</Button>
            </Link>
            {hasPermission(permission, "products_edit") && (
              <Link to={`edit/${record._id}`}>
                <Button type="text" style={{ background: "#B89706", color: "white" }}>
                  Sửa
                </Button>
              </Link>
            )}
            {hasPermission(permission, "products_edit") && (
              <DeleteProduct record={record} onMessage={handleMessage} />
            )}

          </Space>

        </>
      )
    }
  ]

  const handleMessage = (message) => {
    messageSuccess(api, message);
    setReload(!reload);
  };

  const handleAddProduct = () => {
    navigate("create")
  }




  return (

    <>
      {hasPermission(permission, "products_view") ? (
        <>
          {contextHolder}
          <div className="product-manage-header" style={{ display: "flex", justifyContent: "space-between", padding: "20px" }}>
            <h1>Quản lý sản phẩm</h1>
            {hasPermission(permission, "products_create") && (
              <Button type="primary" onClick={handleAddProduct}>+ Thêm sản phẩm</Button>
            )}
          </div>
          <Table dataSource={products} columns={columns} rowKey={"_id"} pagination={{ pageSize: 5 }} />
        </>
      ) : (
        <p style={{ padding: 20, color: "red" }}>Bạn không có quyền truy cập trang này.</p>
      )}
    </>
  )
}
export default ProductManagement;