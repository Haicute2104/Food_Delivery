import { LeftSquareOutlined } from "@ant-design/icons";
import { Button, Form, message} from "antd";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllCategory } from "../../../components/services/Client/categoryService";
import axios from "axios";
import { createProduct } from "../../../components/services/Client/productService";
import { messageSuccess } from "../../../components/UI/message";
import ProductForm from "../../../components/Form/productForm";

function CreateProduct() {
  const navigate = useNavigate();
  const [categories, setCategory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [api, contextHolder] = message.useMessage();
  const [form] = Form.useForm();

  const fetchApi = async () => {
    const result = await getAllCategory();
    setCategory(result.categories)
  }

  useEffect(() => {
    fetchApi();
  }, [])

  const handleBack = () => {
    navigate(-1);
  }

  const handleFinish = async (values) => {
    try {
      setLoading(true)
      const files = values.images || [];

      // Upload ảnh lên Cloudinary
      const uploadPromises = files.map((file) => {
        const formData = new FormData();
        formData.append("file", file.originFileObj); // file gốc
        formData.append("upload_preset", "ImagesFood"); // preset cloudinary
        formData.append("cloud_name", "dvy8r50mr"); // cloud_name

        return axios.post("https://api.cloudinary.com/v1_1/dvy8r50mr/image/upload", formData)
          .then(res => res.data.secure_url);
      });

      const imageUrls = await Promise.all(uploadPromises);

      // Tạo object dữ liệu gửi về backend
      const productData = {
        name: values.name,
        category: values.category,
        description: values.description,
        price: values.price,
        discount: values.discount,
        stock: values.stock,
        images: imageUrls, // mảng link ảnh
        status: values.status,
      };

      const result = await createProduct(productData);
      if (result.code === 200) {
        messageSuccess(api, result.message);
        form.resetFields();
      }
      setLoading(false)

    } catch (error) {
      console.error("Lỗi xử lý form:", error);
    }
  };


  return (
    <>
      {contextHolder}
      <Button onClick={handleBack}> <LeftSquareOutlined />Trở về </Button>
      <h1>Thêm mới sản phẩm</h1>
      <ProductForm 
        onFinish={handleFinish}
        loading={loading}
        buttonText="Thêm sản phẩm"
        categories={categories}/>
    </>
  )
}
export default CreateProduct;