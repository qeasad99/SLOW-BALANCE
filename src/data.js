
const products = [

    {
        id: 1,
        name: "레몬 아메리카노",
        price: 3.5,
        category: "커피",
        img: "/img/img21.jpg",
        desc: "진하게 내린 에스프레소에 생레몬 슬라이스를 더한 상큼한 아메리카노입니다. 커피의 고소한 쓴맛 뒤에 레몬의 산뜻한 향과 은은한 신맛이 이어져 입안이 개운해요. 얼음과 함께 차갑게 마시면 더 청량하고, 식사 후나 더운 날 추천합니다.",
        calories: 15,
        ingredient: "에스프레소, 생레몬, 정제수, 얼음"
    },
    {
        id: 2,
        name: "오트라떼",
        price: 4.5,
        category: "커피",
        img: "/img/img5.jpg",
        desc: "고소한 귀리(오트) 음료와 진한 에스프레소를 섞어 만든 라떼입니다. 우유 대신 식물성 음료를 써서 속이 편안하고, 곡물의 담백한 단맛이 커피의 쌉싸름함과 잘 어울려요. 부드러운 목넘김 덕분에 우유가 부담스러운 분께도 추천합니다.",
        calories: 130,
        ingredient: "에스프레소, 오트 음료, 얼음"
    },
    {
        id: 3,
        name: "당근케이크",
        price: 5.5,
        category: "디저트",
        img: "/img/img7.jpg",
        desc: "촉촉한 당근 시트에 호두의 고소함과 시나몬 향을 더하고, 부드러운 크림치즈 프로스팅을 얹은 케이크입니다. 달콤함이 과하지 않고 식감이 풍성해서 커피나 차와 함께 즐기기 좋아요.",
        calories: 320,
        ingredient: "당근, 통밀가루, 호두, 시나몬, 크림치즈"
    },
    {
        id: 4,
        name: "두부 티라미수",
        price: 7.5,
        category: "디저트",
        img: "/img/img3.jpg",
        desc: "마스카포네 크림 대신 부드러운 두부 크림을 사용해 가볍게 만든 티라미수입니다. 에스프레소에 적신 시트와 진한 코코아 가루가 어우러져 클래식한 맛은 살리고, 느끼함은 줄였어요. 담백하고 깔끔한 디저트를 찾는 분께 어울립니다.",
        calories: 240,
        ingredient: "두부, 마스카포네, 에스프레소, 코코아"
    },
    {
        id: 5,
        name: "두유 라떼",
        price: 4.5,
        category: "커피",
        img: "/img/img23.jpg",
        desc: "에스프레소에 고소한 두유를 더한 라떼입니다. 부드럽고 담백해서 우유 대신 식물성 음료를 찾는 분께 어울려요.",
        calories: 120,
        ingredient: "에스프레소, 무가당 두유, 얼음"
    },
    {
        id: 6,
        name: "자몽 에이드",
        price: 5.5,
        category: "음료",
        img: "/img/img27.jpg",
        desc: "자몽의 쌉싸름하고 상큼한 맛에 탄산을 더했습니다. 시원하게 마시기 좋아요.",
        calories: 90,
        ingredient: "자몽, 탄산수, 레몬즙"
    },
    {
        id: 7,
        name: "바나나 오트 쿠키",
        price: 3.5,
        category: "디저트",
        img: "/img/img25.jpg",
        desc: "바나나와 귀리로 구운 쿠키입니다. 쫀득한 식감과 자연스러운 단맛을 즐길 수 있어요.",
        calories: 180,
        ingredient: "바나나, 오트밀, 아몬드가루"
    },
    {
        id: 8,
        name: "아몬드 라떼",
        price: 4.8,
        category: "커피",
        img: "/img/img26.png",
        desc: "아몬드 음료와 에스프레소를 섞은 라떼입니다. 가볍고 고소한 풍미가 좋아요.",
        calories: 100,
        ingredient: "에스프레소, 아몬드 음료, 얼음"
    },
    {
        id: 9,
        name: "그릭요거트 볼",
        price: 6.5,
        category: "디저트",
        img: "/img/img2.jpg",
        desc: "꾸덕한 그릭요거트에 그래놀라와 제철 과일을 올렸습니다. 가벼운 한 끼로도 좋아요.",
        calories: 280,
        ingredient: "그릭요거트, 그래놀라, 제철 과일"
    },
    {
        id: 10,
        name: "딸기 바나나 스무디",
        price: 5.8,
        category: "음료",
        img: "/img/img28.jpg",
        desc: "딸기와 바나나를 함께 갈아 만든 스무디입니다. 부드럽고 달콤해요.",
        calories: 190,
        ingredient: "딸기, 바나나, 우유 또는 식물성 음료"
    },
    {
        id: 11,
        name: "콜드브루",
        price: 4.2,
        category: "커피",
        img: "/img/img29.jpg",
        desc: "찬물로 천천히 우려낸 커피입니다. 쓴맛이 부드럽고 끝맛이 깔끔해요.",
        calories: 5,
        ingredient: "커피 원두, 정제수"
    },
    {
        id: 12,
        name: "단호박 머핀",
        price: 4.5,
        category: "디저트",
        img: "/img/img30.jpg",
        desc: "단호박을 듬뿍 넣어 촉촉하게 구운 머핀입니다. 은은하고 포근한 단맛이 나요.",
        calories: 230,
        ingredient: "단호박, 통밀가루, 달걀, 아몬드가루"
    },
    {
        id: 13,
        name: "청귤 에이드",
        price: 5.5,
        category: "음료",
        img: "/img/img31.jpg",
        desc: "청귤의 산뜻한 향이 살아 있는 에이드입니다. 새콤하고 청량해요.",
        calories: 85,
        ingredient: "청귤청, 탄산수, 얼음"
    },
    {
        id: 14,
        name: "캐모마일 티",
        price: 3.3,
        category: "음료",
        img: "/img/img32.webp",
        desc: "은은한 꽃향이 나는 허브티입니다. 카페인이 부담스러울 때 편하게 즐겨요.",
        calories: 5,
        ingredient: "캐모마일, 온수"
    },
    {
        id: 15,
        name: "흑임자 라떼",
        price: 5.3,
        category: "커피",
        img: "/img/img33.jpg",
        desc: "고소한 흑임자 크림과 에스프레소가 어우러진 라떼입니다. 진하고 담백한 풍미를 즐길 수 있어요.",
        calories: 210,
        ingredient: "에스프레소, 흑임자, 우유"
    },
    {
        id: 16,
        name: "쑥 바스크 치즈케이크",
        price: 6.8,
        category: "디저트",
        img: "/img/img34.jpg",
        desc: "향긋한 쑥을 넣고 겉을 진하게 구운 치즈케이크입니다. 속은 촉촉하고 부드러워요.",
        calories: 350,
        ingredient: "쑥가루, 크림치즈, 달걀, 생크림"
    },
    {
        id: 17,
        name: "코코넛 라떼",
        price: 5.5,
        category: "커피",
        img: "/img/img36.webp",
        desc: "코코넛 음료와 에스프레소를 섞은 라떼입니다. 은은한 단맛과 향긋함이 특징이에요.",
        calories: 150,
        ingredient: "에스프레소, 코코넛 음료, 얼음"
    },
    {
        id: 18,
        name: "슬로우 그레인 브레드",
        price: 5.5,
        category: "디저트",
        img: "/img/img6.jpg",
        desc: "통곡물 반죽을 천천히 발효해 구운 빵입니다. 씹을수록 고소하고 담백한 맛이 나요.",
        calories: 260,
        ingredient: "통밀가루, 귀리, 호밀, 천연발효종"
    },
    {
        id: 19,
        name: "루비 밸런스 에이드",
        price: 5.8,
        category: "음료",
        img: "/img/img8.jpg",
        desc: "루비 자몽과 라즈베리를 더한 붉은빛 에이드입니다. 새콤달콤하고 청량해요.",
        calories: 95,
        ingredient: "자몽, 라즈베리, 탄산수"
    },
    {
        id: 20,
        name: "그린 브리즈 바",
        price: 4.5,
        category: "디저트",
        img: "/img/img16.jpg",
        desc: "말차와 견과류를 넣어 만든 바입니다. 쌉싸름하고 고소해서 가볍게 즐기기 좋아요.",
        calories: 170,
        ingredient: "말차, 아몬드, 귀리, 꿀"
    },
    {
        id: 21,
        name: "수박 주스",
        price: 5.5,
        category: "음료",
        img: "/img/img14.jpg",
        desc: "잘 익은 수박을 그대로 갈아 만든 주스입니다. 시원하고 달콤해서 더운 날 마시기 좋아요.",
        calories: 80,
        ingredient: "생수박, 얼음"
    },
    {
        id: 22,
        name: "생과일 오렌지 주스",
        price: 6.5,
        category: "음료",
        img: "/img/img11.jpg",
        desc: "생오렌지를 바로 짜서 만든 주스입니다. 상큼한 향과 새콤달콤한 맛을 즐길 수 있어요.",
        calories: 110,
        ingredient: "생오렌지"
    },
    {
        id: 23,
        name: "체리 스무디",
        price: 6.2,
        category: "음료",
        img: "/img/img13.jpg",
        desc: "체리를 얼음과 함께 곱게 갈아 만든 스무디입니다. 진한 과일 풍미와 새콤한 단맛이 좋아요.",
        calories: 180,
        ingredient: "체리, 얼음, 요거트"
    }

];

export default products;
