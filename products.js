const products = [

/* ================= ELECTRONICS ================= */
{id:1,name:"iPhone 14",category:"Electronics",price:900,image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"},
{id:2,name:"Samsung Galaxy",category:"Electronics",price:850,image:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf"},
{id:3,name:"MacBook Pro",category:"Electronics",price:1800,image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8"},
{id:4,name:"HP Laptop",category:"Electronics",price:1200,image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853"},
{id:5,name:"iPad",category:"Electronics",price:600,image:"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0"},
{id:6,name:"Smart Watch",category:"Electronics",price:250,image:"https://images.unsplash.com/photo-1511732351661-4c59a09e8d0b"},
{id:7,name:"Bluetooth Speaker",category:"Electronics",price:180,image:"https://images.unsplash.com/photo-1585386959984-a41552262f0a"},
{id:8,name:"Gaming Mouse",category:"Electronics",price:70,image:"https://images.unsplash.com/photo-1587202372775-e229f172b9d7"},
{id:9,name:"Mechanical Keyboard",category:"Electronics",price:120,image:"https://images.unsplash.com/photo-1519389950473-47ba0277781c"},
{id:10,name:"AirPods",category:"Electronics",price:200,image:"https://images.unsplash.com/photo-1580894908361-967195033215"},
{id:11,name:"Canon Camera",category:"Electronics",price:1500,image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32"},
{id:12,name:"Drone",category:"Electronics",price:1300,image:"https://images.unsplash.com/photo-1508612761958-e931f7dbb6c3"},
{id:13,name:"Power Bank",category:"Electronics",price:40,image:"https://images.unsplash.com/photo-1585386959984-a41552262f0a"},
{id:14,name:"LED Monitor",category:"Electronics",price:300,image:"https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc"},
{id:15,name:"VR Headset",category:"Electronics",price:500,image:"https://images.unsplash.com/photo-1587202372616-b43abea06c2a"},

/* ================= CLOTHES ================= */
{id:16,name:"T-Shirt",category:"Clothes",price:25,image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"},
{id:17,name:"Jeans",category:"Clothes",price:60,image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246"},
{id:18,name:"Hoodie",category:"Clothes",price:70,image:"https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"},
{id:19,name:"Jacket",category:"Clothes",price:90,image:"https://images.unsplash.com/photo-1520975922327-94e7c3f8d3bb"},
{id:20,name:"Dress",category:"Clothes",price:120,image:"https://images.unsplash.com/photo-1521335629791-ce4aec67dd47"},
{id:21,name:"Formal Shirt",category:"Clothes",price:55,image:"https://images.unsplash.com/photo-1593032465171-8f7e1c4b7b4f"},
{id:22,name:"Shorts",category:"Clothes",price:35,image:"https://images.unsplash.com/photo-1598550476439-6847785fcea6"},
{id:23,name:"Sweater",category:"Clothes",price:80,image:"https://images.unsplash.com/photo-1578587018452-892bacefd3f2"},
{id:24,name:"Skirt",category:"Clothes",price:45,image:"https://images.unsplash.com/photo-1583496661160-fb5886a13d4e"},
{id:25,name:"Blazer",category:"Clothes",price:150,image:"https://images.unsplash.com/photo-1520975661595-6453be3f7070"},
{id:26,name:"Tracksuit",category:"Clothes",price:95,image:"https://images.unsplash.com/photo-1556905055-8f358a7a47b2"},
{id:27,name:"Cap",category:"Clothes",price:20,image:"https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"},
{id:28,name:"Leather Jacket",category:"Clothes",price:200,image:"https://images.unsplash.com/photo-1520975922327-94e7c3f8d3bb"},
{id:29,name:"Polo Shirt",category:"Clothes",price:50,image:"https://images.unsplash.com/photo-1603252109303-2751441dd157"},
{id:30,name:"Winter Coat",category:"Clothes",price:220,image:"https://images.unsplash.com/photo-1542060748-10c28b62716b"},

/* ================= SHOES ================= */
{id:31,name:"Sneakers",category:"Shoes",price:150,image:"https://images.unsplash.com/photo-1528701800489-20be3c3e5d21"},
{id:32,name:"Running Shoes",category:"Shoes",price:170,image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"},
{id:33,name:"Boots",category:"Shoes",price:200,image:"https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77"},
{id:34,name:"Sandals",category:"Shoes",price:60,image:"https://images.unsplash.com/photo-1608231387042-66d1773070a5"},
{id:35,name:"Classic Shoes",category:"Shoes",price:140,image:"https://images.unsplash.com/photo-1588361861040-ac9b1018f6d5"},
{id:36,name:"Sport Shoes",category:"Shoes",price:130,image:"https://images.unsplash.com/photo-1600180758895-6b94519a8ba6"},
{id:37,name:"High Heels",category:"Shoes",price:180,image:"https://images.unsplash.com/photo-1520975922327-94e7c3f8d3bb"},
{id:38,name:"Flip Flops",category:"Shoes",price:25,image:"https://images.unsplash.com/photo-1588361861040-ac9b1018f6d5"},
{id:39,name:"Basketball Shoes",category:"Shoes",price:210,image:"https://images.unsplash.com/photo-1600180758895-6b94519a8ba6"},
{id:40,name:"Loafers",category:"Shoes",price:120,image:"https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77"},

/* ================= ACCESSORIES ================= */
{id:41,name:"Backpack",category:"Accessories",price:90,image:"https://images.unsplash.com/photo-1506744038136-46273834b3fb"},
{id:42,name:"Wallet",category:"Accessories",price:40,image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"},
{id:43,name:"Sunglasses",category:"Accessories",price:75,image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083"},
{id:44,name:"Watch",category:"Accessories",price:300,image:"https://images.unsplash.com/photo-1511732351661-4c59a09e8d0b"},
{id:45,name:"Bracelet",category:"Accessories",price:60,image:"https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb"},
{id:46,name:"Necklace",category:"Accessories",price:120,image:"https://images.unsplash.com/photo-1519681393784-d120267933ba"},
{id:47,name:"Ring",category:"Accessories",price:200,image:"https://images.unsplash.com/photo-1519681393784-d120267933ba"},
{id:48,name:"Belt",category:"Accessories",price:35,image:"https://images.unsplash.com/photo-1585386959984-a41552262f0a"},
{id:49,name:"Handbag",category:"Accessories",price:180,image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"},
{id:50,name:"Travel Bag",category:"Accessories",price:250,image:"https://images.unsplash.com/photo-1506744038136-46273834b3fb"},

/* ================= HOME ================= */
{id:51,name:"Table Lamp",category:"Home",price:70,image:"https://images.unsplash.com/photo-1505691723518-36a5ac3b2f77"},
{id:52,name:"Office Chair",category:"Home",price:220,image:"https://images.unsplash.com/photo-1505842465776-3d90f6163101"},
{id:53,name:"Wall Clock",category:"Home",price:50,image:"https://images.unsplash.com/photo-1504196606672-aef5c9cefc92"},
{id:54,name:"Sofa",category:"Home",price:900,image:"https://images.unsplash.com/photo-1505691938895-1758d7feb511"},
{id:55,name:"Coffee Table",category:"Home",price:180,image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"},
{id:56,name:"Bed Frame",category:"Home",price:700,image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"},
{id:57,name:"Dining Table",category:"Home",price:800,image:"https://images.unsplash.com/photo-1505691723518-36a5ac3b2f77"},
{id:58,name:"Curtains",category:"Home",price:120,image:"https://images.unsplash.com/photo-1504196606672-aef5c9cefc92"},
{id:59,name:"Carpet",category:"Home",price:300,image:"https://images.unsplash.com/photo-1505842465776-3d90f6163101"},
{id:60,name:"Bookshelf",category:"Home",price:400,image:"https://images.unsplash.com/photo-1505691938895-1758d7feb511"},

/* EXTRA PRODUCTS */
{id:61,name:"Gaming Chair",category:"Home",price:350,image:"https://images.unsplash.com/photo-1505842465776-3d90f6163101"},
{id:62,name:"Tablet",category:"Electronics",price:500,image:"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0"},
{id:63,name:"Smart TV",category:"Electronics",price:1400,image:"https://images.unsplash.com/photo-1593784991095-a205069470b6"},
{id:64,name:"Printer",category:"Electronics",price:320,image:"https://images.unsplash.com/photo-1587202372616-b43abea06c2a"},
{id:65,name:"Gaming Console",category:"Electronics",price:600,image:"https://images.unsplash.com/photo-1606813907291-d86efa9b94db"}

];
