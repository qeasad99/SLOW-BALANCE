import data from "../data";
import { useParams } from "react-router-dom";

function Detail() {
    const { id } = useParams();
    const item = data.find((pro) => {
        return pro.id == id;



    });
    return (
        <>

            <div className="pro_all">

                <div className="left">
                    <img src={item.img} alt={item.name} />
                </div>
                <div className="right">
                    <p>{item.name}</p>
                    <p>{item.price}</p>
                    <p>상세정보 : {item.desc}</p>

                </div>
            </div>
        </>



    )
}
export default Detail;