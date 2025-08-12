import { Button, Form, Image, InputNumber, Tag, notification, message, Card, Space, Row, Col } from "antd";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getInfoProduct } from "../../components/services/Client/productService";
import "./detail.css";
import { getDetailCategory } from "../../components/services/Client/categoryService";

function DetailProduct(){
  const params = useParams();

  const id = params.id;
  const navigate = useNavigate();
  const [productDetail, setProductDetail] = useState([]);
  const [category, setCategory] = useState([]);
  const [loadings, setLoadings] = useState([]);

  useEffect(() => {
    const fetchApi = async () => {
      const result = await getInfoProduct(id);
      if(result){
        const idCategory = result.infoProduct.category;
        const result2 = await getDetailCategory(idCategory);
        if(result2.code === 200){
          setCategory(result2.category);
        }
      }
      setProductDetail(result.infoProduct);
    };
    fetchApi();
  }, []);



  const handleBack = () =>{
    navigate(-1);
  }

  const handleAddToCart = (values) => {
    console.log(values);
    console.log(id);
  }
  return(
    <>
      <Button onClick={handleBack} color="default">Trở về</Button>
      <h1>Trang chi tiết sản phẩm</h1>
      <div className="detail">
        <div className="detail__block">
          <div className="detail__block--img">
            <div className="detail__block--main">
              {productDetail.images && productDetail.images.length > 0 ? (
                <>
                  <div className="detail__block--main" >
                    <Image.PreviewGroup items={productDetail.images}>
                      <Image
                        width={400}
                        src={productDetail.images[0]}
                      />
                    </Image.PreviewGroup>
                  </div>
                  <div className="detail__block--sp">
                    {productDetail.images[1] && (
                      <Image width={200} src={productDetail.images[1]} />
                    )}
                    {productDetail.images[2] && (
                      <Image width={200} src={productDetail.images[2]} />
                    )}
                  </div>
                </>
              ) : (
                <p>Không có hình ảnh</p>
              )}
            </div>
          </div>

          <div className="detail__block--content" data-aos="fade-up">
            <div className="detail__block--category">
              <p>{category.name}</p>
            </div>

            <div className="detail__block--title">
              <h4>{productDetail?.name}</h4>
            </div>

            <div className="detail__block--form">
              <Form onFinish={handleAddToCart}>
                <Form.Item name="quantity" initialValue={1}>
                  <InputNumber
                    min={1}
                    max={10}
                    changeOnWheel
                  />
                </Form.Item>
                <p>Giá: {productDetail?.price?.toLocaleString('vi-VN')} đ</p>

                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loadings[3]}
                
                >
                  Thêm vào giỏ hàng
                </Button>
              </Form>
            </div>
            <div className="detail__block--stock" style={{ margin:" 15px 0 15px" }}>
              <span>Số lượng: <Tag color="green">{productDetail.stock}</Tag></span>
            </div>
            <div className="detail__block--desc" >
              <span>Mô tả bánh :<span dangerouslySetInnerHTML={{ __html: productDetail.description }}>
              </span></span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
export default DetailProduct;