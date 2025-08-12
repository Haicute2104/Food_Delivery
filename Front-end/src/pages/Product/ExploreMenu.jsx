import { useEffect, useState } from "react";
import { menu_list } from "../../assets/assets";
import "./ExploreMenu.css"
import { getAllCategory } from "../../components/services/Client/categoryService";
function ExploreMenu({onSelectKey, onSelectValue}) {
  const [categories, setCategory] = useState([]);

  useEffect(() => {
    const fetchApi = async () =>{
      const result = await getAllCategory();
      if(result.code === 200){
        setCategory(result.categories);
      }
    }
    fetchApi();
  }, []);


  return (
    <>
      <div className="explore-menu">
        <div className="explore-menu-list">
          {categories.map((item, index) => {
            return (
              <>
                <div className="explore-menu-item" key={index} onClick={() => {onSelectValue(item._id); onSelectKey("category")}}>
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