import { useEffect, useState } from "react";
import { getAllListProduct } from "../../components/services/Client/productService";
import { Card, Flex, Layout, Rate, Select, Spin } from "antd";
import './index.css'
import ExploreMenu from "./ExploreMenu";
import { Link } from "react-router-dom";

function Product() {
  const [products, setProducts] = useState([]);
  const [fillterKey, setFillterKey] = useState("")
  const [fillterValue, setFillterValue] = useState("")
  const [sortKey, setSortKey] = useState("")
  const [sortValue, setSortValue] = useState("");
  const [spinning, setSpinning] = useState(false);
  const { Meta } = Card;

  const { Header, Sider, Content } = Layout;

  useEffect(() => {
    const fetchApi = async () => {
      setSpinning(true);
      const result = await getAllListProduct(fillterKey, fillterValue, sortKey, sortValue);
      setProducts(result.products);
      setSpinning(false);
    }
    fetchApi();
  }, [fillterKey, fillterValue, sortKey, sortValue]);

  const handleSort = (value) => {
    if (value) {
      const [sortKey, sortValue] = value.split("-");
      setSortKey(sortKey);
      setSortValue(sortValue);
    }
  }
  return (
    <>

      <Layout style={{ border: "1px solid gray" }}>
          <Sider width="15%" style={{ background: "none", borderRight: "1px solid gray" }}>
            <Select
              title="Sắp xếp"
              style={{ width: "100%" }}
              onChange={(value) => handleSort(value)} // xử lý khi chọn
              defaultValue="default"
            >

              <Select.Option value="default">Mặc định</Select.Option>
              <Select.Option value="price-asc">Giá tăng dần</Select.Option>
              <Select.Option value="price-desc">Giá giảm dần</Select.Option>
              <Select.Option value="rating-asc">Đánh giá thấp → cao</Select.Option>
              <Select.Option value="rating-desc">Đánh giá cao → thấp</Select.Option>
            </Select>
        </Sider>
        <Layout>
          <Header style={{ height: "15%",background: "none", marginBottom: "60px"}}>
            {/* <h1>Top food</h1> */}
            <ExploreMenu onSelectKey={setFillterKey} onSelectValue={setFillterValue} />
          </Header>
          <Content style={{ height: "85%" }} >
            <div className="product-list">
              {products.map((item, index) => {
                return (
                  <>
                    <div className="product-item" key={index} >
                      <Link to={`${item._id}`}>
                        <Card
                          hoverable
                          style={{ width: 240 }}
                          cover={<img alt="example" src={item.images[0]} style={{ width: "100%", height: "150px", objectFit: "cover" }} />}
                        >
                          <Meta title={item.name} description={item.description} />
                          <div className="product-footer">
                            <p>{(item.price).toLocaleString('vi-VN')} đ</p>
                            <Rate allowHalf defaultValue={item.rating} disabled></Rate>
                          </div>
                        </Card>
                      </Link>
                      
                    </div>
                  </>
                )
              })}

            </div>
          </Content>
        </Layout>
      </Layout>
      <Spin spinning={spinning} size="large" fullscreen={true} delay={0.5}/>
    </>
  )
}
export default Product;