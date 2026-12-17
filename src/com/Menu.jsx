function Menu({ item }) {


    return (
        <ul className="all">
            <li><img src={item.img} alt={item.name} /></li>
            <li>{item.name}</li>
            <li>{item.price}</li>
        </ul>
    )
}
export default Menu;