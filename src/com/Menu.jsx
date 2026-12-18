
import { Link } from "react-router-dom"



function Menu({ item }) {


    return (
        <>


            <ul className="all" key={item.name}>


                <li><img src={item.img} alt={item.name}></img></li>
                <li>{item.name}</li>
                <li>{item.price}</li>
                <Link className="detail_link" to={`/detail/${item.id}`}>상세보기</Link>
            </ul>




        </>





    )
}
export default Menu;