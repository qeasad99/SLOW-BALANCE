import './App.css'
import Menu from "./com/Menu";
import Detail from "./com/Detail";
import products from "./data";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';

import 'swiper/css/pagination';

import 'swiper/css/navigation';

import './styles.css';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { Link, Routes, Route } from "react-router-dom";



function MenuPage({ initialCategory = "전체" }) {


    const [list, setList] = useState(initialCategory);
    const [search, setSearch] = useState("");

    let items = []
    if (list == "전체") {
        items = products

    } else {
        items = products.filter((product) => {

            return product.category == list
        })
        console.log(items)
    }
    const result = items.filter((item) => {
        return item.name.includes(search);
    });



    return (
        <div>
            <h2>MENU</h2>
            <div className='search-box'>
                <input value={search} placeholder='메뉴입력' onChange={(e) => {
                    return setSearch(e.target.value);
                }}></input>
                <FontAwesomeIcon icon={faMagnifyingGlass} className="search-icon" /></div>
            <button className={list === "전체" ? "active" : ""}
                onClick={() => { setList("전체") }}>전체</button>
            <button className={list === "커피" ? "active" : ""} onClick={() => { setList("커피") }} >커피</button>
            <button className={list === "디저트" ? "active" : ""} onClick={() => { setList("디저트") }} >디저트</button>



            <div className="product-list">
                {(search ? result : items).map((item) => {
                    return <Menu item={item} key={item.id} />;
                })}
            </div>
        </div >
    )
}


function App() {


    return (
        <>
            <header>
                <h1>
                    <Link to="/">
                        <img src="/img/logo.png" alt="logo" />
                    </Link>
                </h1>
                <nav>
                    <ul className="header_ul">

                        <li><Link to="/Menu">MENU</Link></li>
                        <li><Link to="/Cof">COFFEE</Link></li>
                        <li><Link to="/Des">DESSERT</Link></li>
                    </ul>
                </nav>

            </header>
            <visual>

                <div className="bg">
                    <div class="txt">
                        <h2>Slow Balanced Sweet</h2>
                        <h3>HEALTHY DESSERT & COFFEE</h3></div>


                </div>
            </visual>

            <div className="home-btn-wrap">
                <Link to="/" className="home-link">Home</Link>
            </div>


            <Routes>
                <Route path="/" element={<MenuPage key="all-home" />} />
                <Route path="/Menu" element={<MenuPage key="all-menu" />} />
                <Route path="/Cof" element={<MenuPage key="coffee" initialCategory="커피" />} />
                <Route path="/Des" element={<MenuPage key="dessert" initialCategory="디저트" />} />
                <Route path="/Detail/:id" element={<Detail />} />
            </Routes>

            <div className="slide-wrap">
                <h2 className="Sig">SIGNATURE</h2>
                <Swiper
                    spaceBetween={30}
                    centeredSlides={true}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    pagination={{
                        clickable: true,
                    }}
                    navigation={true}
                    modules={[Autoplay, Pagination, Navigation]}
                    className="mySwiper"
                >
                    <SwiperSlide>    <div
                        className="slide-img"
                        style={{ backgroundImage: "url('/img/img6.jpg')" }}
                    ></div>
                        <span>Slow Grain Bread</span></SwiperSlide>
                    <SwiperSlide>    <div
                        className="slide-img"
                        style={{ backgroundImage: "url('/img/img8.jpg')" }}
                    ></div>
                        <span>Ruby Balance Ade</span></SwiperSlide>
                    <SwiperSlide>    <div
                        className="slide-img"
                        style={{ backgroundImage: "url('/img/img16.jpg')" }}
                    ></div>
                        <span>Green Breeze Bar</span></SwiperSlide>

                </Swiper>
            </div>







        </>
    )
}

export default App
