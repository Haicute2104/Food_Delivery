import { useNavigate, useParams } from "react-router-dom";
import ProductForm from "../../../components/Form/productForm";
import { useEffect, useState } from "react";
import { getAllCategory } from "../../../components/services/Client/categoryService";
import { getInfoProduct, updateProduct } from "../../../components/services/Client/productService";
import { Button, Form, message } from "antd";
import { messageSuccess } from "../../../components/UI/message";

function EditProduct() {
  //Lấy id
  const params = useParams();
  const id = params.id;

  //Trở về
  const navigate = useNavigate();

  const [categories, setCategory] = useState([]);
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(false);

  const [api, contextHolder] = message.useMessage();
  useEffect(() => {
    const fetchApi = async () => {
      const result1 = await getAllCategory();
      const result2 = await getInfoProduct(id);

      const rawProduct = result2?.infoProduct;

      //format lại ảnh để gán lại upload
      const fileListFormatted = rawProduct?.images?.map((url, index) => ({
        uid: `${index}`,
        name: `image-${index}.jpg`,
        status: 'done',
        url: url,
      })) || [];

      setCategory(result1.categories);

      if (rawProduct) {
        setProduct({
          ...rawProduct,
          images: fileListFormatted
        });
      }
      setProduct({
        ...rawProduct,
        images: fileListFormatted
      });
    };
    fetchApi();
  }, [id]);

  console.log(product);

  const handleUpdate = async (values) => {
  setLoading(true);
  try {
    const newImages = [];
    const existingImages = [];

    for (let file of values.images) {
      if (file.originFileObj) {
        // Upload ảnh mới lên Cloudinary
        const formData = new FormData();
        formData.append("file", file.originFileObj);
        formData.append("upload_preset", "ImagesFood"); // thay bằng preset thực tế của bạn

        const res = await fetch("https://api.cloudinary.com/v1_1/dvy8r50mr/image/upload", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();
        newImages.push(data.secure_url);
      } else if (file.url) {
        // Ảnh cũ vẫn giữ lại
        existingImages.push(file.url);
      }
    }

    const allImages = [...existingImages, ...newImages];

    // Tạo object JSON gửi lên server
    const dataNewProduct = {
      name: values.name,
      category: values.category,
      description: values.description,
      price: values.price,
      discount: values.discount || 0,
      stock: values.stock,
      status: values.status,
      images: allImages,
    };

    // console.log(updatedProduct);
    const result = await updateProduct(id, dataNewProduct);

    console.log(result);

    if (result.code === 200) {
      messageSuccess(api, result.message);
    } else {
      message.error(result.message);
    }

  } catch (err) {
    console.error("Update error:", err);
    message.error("Cập nhật thất bại");
  } finally {
    setLoading(false);
  }
};



  const handleBack = () => {
    navigate(-1);
  }

  return (
    <>
      {contextHolder}
      <Button onClick={handleBack}>Trở về</Button>
      <h1>Chỉnh sửa sản phẩm</h1>

      <ProductForm
        onFinish={handleUpdate}
        loading={loading}
        buttonText="Cập nhật"
        categories={categories}
        initialValues={product}
      />

    </>
  )
}
export default EditProduct;