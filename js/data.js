// Static data - edit freely. Prices are in Rand (R).
const CATS=["Electronics","Fashion","Home & Living","Beauty","Sports"];
const VENDORS=[
{id:1,name:"VoltHub",e:"🔌",desc:"Everyday gadgets and accessories from trusted brands.",cats:["Electronics"],rating:4.7,email:"hello@volthub.example",phone:"011 100 0001"},
{id:2,name:"Thread & Needle",e:"👕",desc:"Locally made clothing and accessories.",cats:["Fashion"],rating:4.5,email:"shop@threadneedle.example",phone:"011 100 0002"},
{id:3,name:"Home Nest",e:"🛋️",desc:"Simple, durable pieces for living spaces.",cats:["Home & Living"],rating:4.6,email:"care@homenest.example",phone:"011 100 0003"},
{id:4,name:"Glow Lab",e:"🧴",desc:"Skincare and body care made in small batches.",cats:["Beauty"],rating:4.8,email:"team@glowlab.example",phone:"011 100 0004"},
{id:5,name:"Active Zone",e:"⚽",desc:"Training gear for gym, road and field.",cats:["Sports"],rating:4.4,email:"info@activezone.example",phone:"011 100 0005"}];
const PRODUCTS=[
{id:1,v:1,n:"Wireless Earbuds",c:"Electronics",price:499,stock:25,rating:4.6,pop:95,e:"🎧",d:"Bluetooth 5.3 earbuds with 24-hour battery case.",specs:{Battery:"24 h with case",Connection:"Bluetooth 5.3",Warranty:"12 months"}},
{id:2,v:1,n:"Power Bank 20,000mAh",c:"Electronics",price:349,stock:40,rating:4.5,pop:88,e:"🔋",d:"Fast-charge power bank with two USB ports.",specs:{Capacity:"20,000 mAh",Ports:"2 x USB-A, 1 x USB-C",Warranty:"6 months"}},
{id:3,v:1,n:"Smart Watch",c:"Electronics",price:899,stock:0,rating:4.3,pop:70,e:"⌚",d:"Heart-rate, sleep and step tracking.",specs:{Display:"1.4 inch AMOLED",Battery:"7 days",Water:"IP68"}},
{id:4,v:2,n:"Cotton Hoodie",c:"Fashion",price:379,stock:30,rating:4.5,pop:90,e:"🧥",d:"Heavyweight brushed-cotton hoodie.",specs:{Material:"100% cotton",Fit:"Relaxed",Sizes:"S-XXL"}},
{id:5,v:2,n:"Canvas Backpack",c:"Fashion",price:299,stock:18,rating:4.4,pop:76,e:"🎒",d:"Padded laptop sleeve and two side pockets.",specs:{Capacity:"22 L",Material:"Waxed canvas",Laptop:"Up to 15 inch"}},
{id:6,v:2,n:"Leather Belt",c:"Fashion",price:159,stock:50,rating:4.2,pop:55,e:"👔",d:"Full-grain leather belt with steel buckle.",specs:{Material:"Leather",Width:"35 mm",Sizes:"S-XL"}},
{id:7,v:3,n:"Ceramic Mug Set (4)",c:"Home & Living",price:189,stock:60,rating:4.6,pop:84,e:"☕",d:"Four hand-glazed 350ml mugs.",specs:{Volume:"350 ml each",Material:"Stoneware",Care:"Dishwasher safe"}},
{id:8,v:3,n:"LED Desk Lamp",c:"Home & Living",price:259,stock:22,rating:4.5,pop:79,e:"💡",d:"Dimmable lamp with three colour temperatures.",specs:{Power:"10 W",Modes:"3 colour temps",Cable:"USB-C"}},
{id:9,v:3,n:"Throw Blanket",c:"Home & Living",price:219,stock:35,rating:4.7,pop:73,e:"🛏️",d:"Soft woven throw for the couch or bed.",specs:{Size:"130 x 170 cm",Material:"Cotton blend",Care:"Machine wash"}},
{id:10,v:4,n:"Vitamin C Serum",c:"Beauty",price:229,stock:45,rating:4.8,pop:93,e:"🧴",d:"Brightening serum for daily use.",specs:{Volume:"30 ml",Skin:"All types",Origin:"Made in SA"}},
{id:11,v:4,n:"Shea Body Butter",c:"Beauty",price:149,stock:60,rating:4.7,pop:81,e:"🧈",d:"Rich, unscented body butter.",specs:{Volume:"250 ml",Skin:"Dry",Origin:"Made in SA"}},
{id:12,v:4,n:"Lip Balm Trio",c:"Beauty",price:69,stock:80,rating:4.4,pop:62,e:"💄",d:"Three flavoured balms with SPF 15.",specs:{Count:"3",SPF:"15",Origin:"Made in SA"}},
{id:13,v:5,n:"Yoga Mat",c:"Sports",price:249,stock:28,rating:4.5,pop:77,e:"🧘",d:"6mm non-slip mat with carry strap.",specs:{Thickness:"6 mm",Size:"183 x 61 cm",Material:"TPE"}},
{id:14,v:5,n:"Resistance Bands Set",c:"Sports",price:129,stock:55,rating:4.4,pop:68,e:"🏋️",d:"Five bands from light to extra heavy.",specs:{Count:"5",Material:"Latex",Includes:"Carry bag"}},
{id:15,v:5,n:"Football Size 5",c:"Sports",price:199,stock:0,rating:4.3,pop:58,e:"⚽",d:"Match-quality football, machine stitched.",specs:{Size:"5",Material:"PU",Use:"Grass and turf"}},
{id:16,v:5,n:"Insulated Water Bottle",c:"Sports",price:179,stock:42,rating:4.6,pop:86,e:"🧊",d:"Keeps drinks cold for 24 hours.",specs:{Volume:"750 ml",Material:"Steel",Cold:"24 h"}}];
const REVIEWS=[{n:"Thandi M.",t:"Great quality and quick delivery. Would buy again.",s:5},{n:"Sipho K.",t:"Good value for the price. Packaging was neat.",s:4},{n:"Aisha P.",t:"As described. Seller replied fast to my question.",s:5}];
