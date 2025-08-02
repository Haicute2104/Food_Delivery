import { useEffect, useState } from "react";
import { menu_list } from "../../assets/assets";
import "./ExploreMenu.css"
import { getAllCategory } from "../../components/services/Client/categoryService";
function ExploreMenu() {
  const [categories, setCategory] = useState([]);

  useEffect(() => {
    const fetchApi = async () =>{
      const result = await getAllCategory();
      if(result.code === 200){
        setCategory(result.categories);
      }
    }
    fetchApi();
  }, [])
  return (
    <>
      <div className="explore-menu">
        <h1>Explore menu</h1>
        <p className="explore-menu-text">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Doloremque nam, eos nostrum totam distinctio, blanditiis vitae hic ea quis quas aliquam, in modi! Recusandae sunt facere minus itaque quasi ut?</p>
        <div className="explore-menu-list">
          {categories.map((item, index) => {
            return (
              <>
                <div className="explore-menu-item" key={index}>
                  <div className="explore-menu-item-img">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="explore-menu-item-content">
                    <p>{item.name}</p>
                  </div>
                </div>
              </>
            )
          })}
        </div>
      </div>


    </>
  )
}
export default ExploreMenu;