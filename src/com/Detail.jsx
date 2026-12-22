
import data from "../data";
import { useParams } from "react-router-dom";

function Detail() {
    const { id } = useParams();

    const item = data.find((pro) => {
        return pro.id == id;
    });

    // 상품이 없을 경우
    if (!item) {
        return <p>상품을 찾을 수 없습니다.</p>;
    }

    return (
        <>
            <div className="pro_all">

                <div className="left">
                    <img src={item.img} alt={item.name} />
                </div>

                <div className="right">
                    <p className="name">{item.name}</p>
                    <p>{item.price}</p>

                    <p>상세정보 : {item.desc}</p>

                    <div className="nutrition-info">

                        <div className="calorie">
                            <span>CALORIES</span>
                            <strong>{item.calories} kcal</strong>
                        </div>

                        <div className="ingredient">
                            <span>INGREDIENTS</span>
                            <p>{item.ingredient}</p>
                        </div>

                    </div>

                </div>

            </div>
        </>
    );
}

export default Detail;
