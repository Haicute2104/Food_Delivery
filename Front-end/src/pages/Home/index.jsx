import { Button } from "antd";
import "./home.css";
import { assets } from "../../assets/assets";
import ExploreMenu from "../Product/ExploreMenu";

function Home() {
  return (
    <>
      <div className="home">
        <div className="home-img">
          <img src={assets.header_img} alt="" />
        </div>
        <div className="home-contents">
          <h2>Order your favorite food here</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora maiores dolore quam maxime blanditiis rem, consectetur explicabo laboriosam repellendus ipsum ullam laudantium magni labore consequatur voluptas dolor doloribus praesentium. Fugit.</p>
          <Button>View Menu</Button>
        </div>

        
      </div>
      <ExploreMenu/>

    </>
  )
}
export default Home;