import { useEffect, useState } from "react";
import { getAllListProduct } from "../../components/services/Client/productService";
import { Card, Rate } from "antd";
import './index.css'
import ExploreMenu from "./ExploreMenu";

function Product() {
  const [products, setProducts] = useState([]);
  const { Meta } = Card;


  useEffect(() => {
    const fetchApi = async () => {
      const result = await getAllListProduct();
      setProducts(result.products);
    }
    fetchApi();
  }, []);

  console.log(products)

  return (

    <>
      <h1>Top food</h1>
      <ExploreMenu/>
      <div className="product-list">
        {products.map((item, index) => {
          return (
            <>
              <div className="product-item" key={index} >
                 <Card
                    hoverable
                    style={{ width: 240 }}
                    cover={<img alt="example" src={item.images[0]} style={{ width:"100%", height:"150px", objectFit:"cover" }} />}
                  >
                    <Meta title={item.name} description={item.description} />
                    <div className="product-footer">
                      <p>{(item.price).toLocaleString('vi-VN')} đ</p>
                      <Rate allowHalf defaultValue={item.rating} disabled></Rate>
                    </div>
                  </Card>
              </div>
            </>
          )
        })}

      </div>
     
    </>
  )
}
export default Product;