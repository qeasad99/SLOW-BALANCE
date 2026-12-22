import './App.css'
import Menu from "./com/Menu";
import Detail from "./com/Detail";
import products from "./data";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faInstagram } from '@fortawesome/free-brands-svg-icons';

import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';

import 'swiper/css/pagination';

import 'swiper/css/navigation';

import './styles.css';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { Link, Routes, Route, useLocation } from "react-router-dom";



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
            <div id="menu">
                <h2>MENU</h2>
                <div className='search-box'>
                    <input value={search} placeholder='메뉴입력' onChange={(e) => {
                        return setSearch(e.target.value);
                    }}></input>
                    <FontAwesomeIcon icon={faMagnifyingGlass} className="search-icon" /></div>
                <div className="allbutton">
                    <button className={list === "전체" ? "active" : ""}
                        onClick={() => { setList("전체") }}>전체</button>
                    <button className={list === "커피" ? "active" : ""} onClick={() => { setList("커피") }} >커피</button>
                    <button className={list === "음료" ? "active" : ""} onClick={() => { setList("음료") }}>음료</button>
                    <button className={list === "디저트" ? "active" : ""} onClick={() => { setList("디저트") }} >디저트</button></div></div>



            <div className="product-list">
                {(search ? result : items).map((item) => {
                    return <Menu item={item} key={item.id} />;
                })}
            </div>
        </div >
    )
}

function ScrollToMenu() {
    const location = useLocation();

    useEffect(() => {
        if (location.hash === "#menu") {
            document.getElementById("menu")?.scrollIntoView({
                behavior: "smooth"
            });
        }

        if (location.hash === "#visit") {
            document.getElementById("visit")?.scrollIntoView({
                behavior: "smooth"
            });
        }
    }, [location]);

    return null;
}


function App() {
    const [menuOpen, setMenuOpen] = useState(false);


    return (
        <>
            <header className="pc_header">
                <h1>
                    <Link to="/">
                        <img src="/img/logo.png" alt="logo" />
                    </Link>
                </h1>
                <nav>
                    <ul className="header_ul">
                        <li><Link to="/Menu#menu">MENU</Link></li>
                        <li><Link to="/Cof#menu">COFFEE</Link></li>
                        <li><Link to="/Drink#menu">DRINK</Link></li>
                        <li><Link to="/Des#menu">DESSERT</Link></li>
                        <li><Link to="/#visit">VISIT</Link></li>
                    </ul>
                </nav>

            </header>

            {/* 모바일 헤더 */}
            {/* 모바일 헤더 */}
            <header className="mobile_header">

                <h1 className="mobile_logo">
                    <Link to="/">
                        <img src="/img/logo.png" alt="A 로고" />
                    </Link>
                </h1>

                <nav>
                    <ul className="mobile_nav">

                        <li className="mobile_menu">
                            <button
                                className="mobile_menu_btn"
                                onClick={() => setMenuOpen(!menuOpen)}
                            >
                                MENU
                            </button>

                            <ul className={`mobile_sub ${menuOpen ? "open" : ""}`}>
                                <li>
                                    <Link to="/Cof#menu" onClick={() => setMenuOpen(false)}>
                                        COFFEE
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/Drink#menu" onClick={() => setMenuOpen(false)}>
                                        DRINK
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/Des#menu" onClick={() => setMenuOpen(false)}>
                                        DESSERT
                                    </Link>
                                </li>
                            </ul>
                        </li>

                        <li>
                            <Link to="/#visit">VISIT</Link>
                        </li>

                    </ul>
                </nav>

            </header>
            <ScrollToMenu />
            <visual>

                <div className="bg">
                    <div className="txt">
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
                <Route path="/Drink" element={<MenuPage key="drink" initialCategory="음료" />} />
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

            <div className='place' id="visit">
                <h2>VISIT US</h2>
                <img src="/img/imgplace.jpg" alt="매장사진"></img>

                <ul className='txt'>
                    <li>
                        <p className='info'>OPENING HOURS</p>
                        <p>월요일 – 금요일  10:00 – 20:00</p>
                        <p>토요일 – 일요일  11:00 – 21:00</p>
                    </li>
                    <li>
                        <p className='info'>LOCATION</p>
                        <p>서울특별시 성동구 서울숲길 24</p>
                        <p>서울숲역 5번 출구 도보 5분</p>
                    </li>
                    <li>
                        <p className='info'>CONTACT</p>
                        <p>02-1234-5678</p>
                        <p>문의 및 단체 주문 상담</p>
                    </li>


                </ul>




            </div>
            <footer>
                <ul>
                    <li>
                        <p>OUR MOMENT</p>
                        <p className='txt'>TAKE A LITTLE BREAK.</p>
                        <p>잠시 쉬어가는 여유로운 순간</p>
                        <p>나만의 속도로 즐기는 하루</p>
                    </li>
                    <li> <Link to="/">
                        <img src="/img/logo.png" alt="logo" />
                    </Link></li>
                    <li>
                        <p>FOLLOW US</p>
                        <p className='txt'>DAILY INSPIRATION</p>
                        <p>새로운 소식과 시즌 메뉴</p>
                        <p className='txtline'>

                            <a href="https://www.instagram.com/a.healthycafe/">
                                <FontAwesomeIcon icon={faInstagram} />
                                Instagram @a.healthycafe
                            </a>
                        </p>
                    </li>
                </ul>

                <p className='line'>© 2026 A. ALL RIGHTS RESERVED.</p>


            </footer>







        </>
    )
}

export default App
