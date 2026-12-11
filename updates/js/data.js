// Static data - edit freely. Prices are demo prices in Rand (R). Reviews and ratings are sample data.
// Photos are Unsplash images of each product TYPE. "Find this product" links open a search for the exact item on Takealot.
const U=(id,w=640)=>"https://images.unsplash.com/photo-"+id+"?auto=format&fit=crop&w="+w+"&q=70";
const IMG={headphones:"1505740420928-5e560c06d30e",headphones2:"1546435770-a3e426bf472b",earbuds:"1590658268037-6bf12165a8df",
watch:"1523275335684-37898b6baf30",smartwatch:"1546868871-7041f2a55e12",laptop:"1517336714731-489689fd1ca8",laptop2:"1496181133206-80ce9b88a853",
phone:"1511707171634-5f897ff02aa9",sneakerRed:"1542291026-7eec264c27ff",sneaker2:"1549298916-b41d501d3772",sneaker3:"1460353581641-37baddab0fa2",
sneaker4:"1491553895911-0055eca6402d",hoodie:"1556821840-3a63f95609a7",backpack:"1553062407-98eeb64c6a62",jeans:"1542272604-787c3835535d",
tee:"1521572163474-6864f9cf17ab",shades:"1572635196237-14b3f281503f",lamp:"1507473885765-e6ed057f782c",serum:"1620916566398-39f1143ab7be",
skincare:"1556228720-195a672e8a03",lipstick:"1586495777744-4413f21062fa",yoga:"1601925260368-ae2f83cf8b7f",bottle:"1602143407151-7111542de6e8",
football:"1614632537190-23e4146777db",speaker:"1608043152269-423dbba4e7e1",keyboard:"1587829741301-dc798b83add3",mouse:"1527864550417-7fd91fc51a46",
camera:"1516035069371-29a1b244cc32",controller:"1606144042614-b2417e99c4e3",sofa:"1555041469-a586c61ea9bc",mugs:"1514228742587-6b1558fcca3d",
coffee:"1517668808822-9ebb02f2a0e6",perfume:"1541643600914-78b084683601",cream:"1608248543803-ba4f8c70ae0b",kitchen:"1556909114-f6e7ad7d3136",
bedroom:"1540518614846-7eded433c457",gym:"1517836357463-d25dfeac3438",makeup:"1522335789203-aabd1fc54bc9",soap:"1600857062241-98e5dba7f214",
powerbank:"1609091839311-d5365f9ff1c5"};

const CATS=["Electronics","Fashion","Footwear","Home & Living","Beauty","Sports"];
const CATIMG={"Electronics":["headphones","🎧"],"Fashion":["hoodie","🧥"],"Footwear":["sneakerRed","👟"],"Home & Living":["sofa","🛋️"],"Beauty":["skincare","🧴"],"Sports":["yoga","🧘"]};

// Official brand websites (used for the "Visit brand" links). Own-label brands have no site.
const BRANDS={"Samsung":"https://www.samsung.com/za/","Anker":"https://www.anker.com/","Levi's":"https://www.levi.com/","Nike":"https://www.nike.com/za",
"Adidas":"https://www.adidas.co.za/","Ray-Ban":"https://www.ray-ban.com/","Herschel":"https://herschel.com/","Casio":"https://www.casio.com/",
"Philips":"https://www.philips.co.za/","TheraBand":"https://www.theraband.com/","Hydro Flask":"https://www.hydroflask.com/","Garmin":"https://www.garmin.com/",
"Puma":"https://www.puma.com/","New Balance":"https://www.newbalance.co.za/","ASICS":"https://www.asics.com/","Apple":"https://www.apple.com/za/",
"Logitech":"https://www.logitech.com/","Canon":"https://www.canon.co.za/","Sony":"https://www.sony.co.za/","HP":"https://www.hp.com/","JBL":"https://www.jbl.com/",
"Beats":"https://www.beatsbydre.com/","Nespresso":"https://www.nespresso.com/","Russell Hobbs":"https://www.russellhobbs.com/","Bialetti":"https://www.bialetti.com/",
"The Ordinary":"https://theordinary.com/","CeraVe":"https://www.cerave.com/","La Roche-Posay":"https://www.laroche-posay.com/","L'Oréal Paris":"https://www.lorealparis.co.za/",
"Maybelline":"https://www.maybelline.com/","NIVEA":"https://www.nivea.co.za/","Calvin Klein":"https://www.calvinklein.com/","Garnier":"https://www.garnier.co.za/"};

const VENDORS=[
{id:1,name:"VoltHub",i:"phone",e:"🔌",color:"#7c3aed",desc:"Phones, power and everyday gadgets from trusted brands.",cats:["Electronics"],rating:4.7,email:"hello@volthub.example",phone:"011 100 0001"},
{id:2,name:"Thread & Needle",i:"hoodie",e:"👕",color:"#db2777",desc:"Fashion staples and accessories from well-known labels.",cats:["Fashion"],rating:4.5,email:"shop@threadneedle.example",phone:"011 100 0002"},
{id:3,name:"Home Nest",i:"sofa",e:"🛋️",color:"#0d9488",desc:"Simple, durable pieces for living spaces.",cats:["Home & Living"],rating:4.6,email:"care@homenest.example",phone:"011 100 0003"},
{id:4,name:"Glow Lab",i:"serum",e:"🧴",color:"#f97316",desc:"Skincare and body care made in small batches in South Africa.",cats:["Beauty"],rating:4.8,email:"team@glowlab.example",phone:"011 100 0004"},
{id:5,name:"Active Zone",i:"yoga",e:"⚽",color:"#16a34a",desc:"Training gear for gym, road and field.",cats:["Sports","Footwear"],rating:4.4,email:"info@activezone.example",phone:"011 100 0005"},
{id:6,name:"Sole Society",i:"sneakerRed",e:"👟",color:"#dc2626",desc:"Sneakers from the biggest names, boxed and ready to go.",cats:["Footwear"],rating:4.8,email:"kicks@solesociety.example",phone:"011 100 0006"},
{id:7,name:"Pixel Pro",i:"laptop",e:"💻",color:"#2563eb",desc:"Laptops, cameras, gaming and desk gear for creators.",cats:["Electronics"],rating:4.6,email:"sales@pixelpro.example",phone:"011 100 0007"},
{id:8,name:"Sound Lounge",i:"headphones",e:"🎧",color:"#9333ea",desc:"Headphones, earbuds and speakers for every budget.",cats:["Electronics"],rating:4.7,email:"listen@soundlounge.example",phone:"011 100 0008"},
{id:9,name:"Kitchen Co.",i:"coffee",e:"☕",color:"#b45309",desc:"Appliances and coffee gear for a better kitchen.",cats:["Home & Living"],rating:4.5,email:"cook@kitchenco.example",phone:"011 100 0009"},
{id:10,name:"Skin Theory",i:"skincare",e:"🧖",color:"#0891b2",desc:"Dermatologist-loved skincare and everyday beauty brands.",cats:["Beauty"],rating:4.9,email:"care@skintheory.example",phone:"011 100 0010"}];

const P=(id,v,i,e,brand,n,c,price,stock,rating,pop,d,specs)=>({id,v,i,e,brand,n,c,price,stock,rating,pop,d,specs,img:IMG[i]});
const PRODUCTS=[
P(1,1,"phone","📱","Samsung","Samsung Galaxy A Series Smartphone","Electronics",5499,18,4.5,90,"Everyday Android smartphone with a bright display and a capable camera.",{Type:"Smartphone",OS:"Android",Warranty:"Manufacturer warranty"}),
P(2,1,"powerbank","🔋","Anker","Anker PowerCore 20000 Power Bank","Electronics",799,40,4.7,88,"High-capacity portable charger for phones, earbuds and tablets.",{Type:"Power bank",Capacity:"20,000 mAh",Warranty:"Manufacturer warranty"}),
P(3,1,"smartwatch","⌚","Samsung","Samsung Galaxy Watch","Electronics",4999,0,4.4,70,"Smartwatch with fitness, sleep and heart-rate tracking.",{Type:"Smartwatch",Works_with:"Android phones"}),
P(4,2,"jeans","👖","Levi's","Levi's 501 Original Jeans","Fashion",1799,35,4.6,86,"The classic straight-leg jean with a button fly.",{Type:"Jeans",Fit:"Straight",Fly:"Button"}),
P(5,2,"hoodie","🧥","Nike","Nike Sportswear Club Hoodie","Fashion",1199,30,4.5,92,"Soft everyday hoodie with a roomy fit and a front pouch pocket.",{Type:"Hoodie",Pocket:"Front pouch"}),
P(6,2,"tee","👕","Adidas","Adidas Essentials T-Shirt","Fashion",399,60,4.3,66,"Simple everyday tee with a classic crew neck.",{Type:"T-shirt",Neck:"Crew"}),
P(7,2,"shades","🕶️","Ray-Ban","Ray-Ban Wayfarer Sunglasses","Fashion",3299,14,4.7,81,"Iconic Wayfarer frame with UV-protective lenses.",{Type:"Sunglasses",Style:"Wayfarer"}),
P(8,2,"backpack","🎒","Herschel","Herschel Little America Backpack","Fashion",2199,16,4.6,77,"Classic backpack with a padded laptop sleeve and magnetic strap closures.",{Type:"Backpack",Laptop_sleeve:"Yes"}),
P(9,2,"watch","⌚","Casio","Casio Vintage Digital Watch","Fashion",899,44,4.5,74,"Retro digital watch with an alarm and stopwatch.",{Type:"Digital watch",Features:"Alarm, stopwatch"}),
P(10,3,"mugs","☕","Home Nest","Ceramic Mug Set (4)","Home & Living",189,60,4.6,84,"Four hand-glazed stoneware mugs for coffee and tea.",{Volume:"350 ml each",Material:"Stoneware",Care:"Dishwasher safe"}),
P(11,3,"lamp","💡","Philips","Philips LED Desk Lamp","Home & Living",699,22,4.5,79,"Adjustable LED desk lamp for study and work.",{Type:"Desk lamp",Light:"LED"}),
P(12,3,"bedroom","🛏️","Home Nest","Cotton Throw Blanket","Home & Living",219,35,4.7,73,"Soft woven throw for the couch or bed.",{Size:"130 x 170 cm",Material:"Cotton blend",Care:"Machine wash"}),
P(13,3,"sofa","🛋️","Home Nest","Scandi 3-Seater Sofa","Home & Living",8999,6,4.6,64,"Clean-lined three-seater with soft fabric upholstery.",{Seats:"3",Style:"Scandinavian",Assembly:"Minimal"}),
P(14,4,"cream","🧈","Glow Lab","Shea Body Butter","Beauty",149,60,4.7,81,"Rich, unscented body butter for dry skin.",{Volume:"250 ml",Skin:"Dry",Origin:"Made in SA"}),
P(15,4,"lipstick","💄","Glow Lab","Lip Balm Trio","Beauty",69,80,4.4,62,"Three flavoured lip balms with SPF 15.",{Count:"3",SPF:"15",Origin:"Made in SA"}),
P(16,4,"serum","🧴","Glow Lab","Vitamin C Serum","Beauty",229,45,4.8,93,"Brightening serum for daily use.",{Volume:"30 ml",Skin:"All types",Origin:"Made in SA"}),
P(17,4,"skincare","💧","Glow Lab","Hydrating Face Mist","Beauty",129,52,4.5,69,"Light, refreshing mist to top up hydration through the day.",{Volume:"100 ml",Skin:"All types",Origin:"Made in SA"}),
P(18,5,"yoga","🧘","Adidas","Adidas Yoga Mat","Sports",499,28,4.5,77,"Non-slip yoga mat with cushioning for floor workouts.",{Type:"Yoga mat",Use:"Yoga, pilates, stretching"}),
P(19,5,"gym","🏋️","TheraBand","TheraBand Resistance Bands Set","Sports",349,55,4.5,68,"Resistance bands for strength training and rehab exercises.",{Type:"Resistance bands",Use:"Strength and rehab"}),
P(20,5,"football","⚽","Adidas","Adidas Starlancer Football Size 5","Sports",399,0,4.3,58,"Size 5 training football for grass and turf.",{Size:"5",Use:"Grass and turf"}),
P(21,5,"bottle","🧊","Hydro Flask","Hydro Flask Insulated Water Bottle","Sports",899,42,4.7,86,"Insulated stainless steel bottle for hot and cold drinks.",{Material:"Stainless steel",Insulated:"Yes"}),
P(22,5,"smartwatch","⌚","Garmin","Garmin Forerunner Running Watch","Sports",5999,9,4.8,72,"GPS running watch for tracking runs, heart rate and training.",{Type:"GPS watch",Use:"Running"}),
P(23,5,"sneaker4","👟","Nike","Nike Revolution Running Shoes","Footwear",1399,33,4.4,80,"Lightweight everyday running shoes with a cushioned sole.",{Type:"Running shoes",Use:"Road running"}),
P(24,6,"sneakerRed","👟","Nike","Nike Air Force 1 '07","Footwear",2399,20,4.9,97,"The classic court-style sneaker with a clean, bold look.",{Type:"Sneakers",Style:"Low-top"}),
P(25,6,"sneaker2","👟","Adidas","Adidas Samba OG","Footwear",2299,17,4.8,95,"Heritage football-inspired sneaker with a suede toe overlay.",{Type:"Sneakers",Style:"Low-top"}),
P(26,6,"sneaker3","👟","Puma","Puma Suede Classic","Footwear",1799,24,4.6,83,"Iconic suede low-top sneaker.",{Type:"Sneakers",Material:"Suede"}),
P(27,6,"sneaker4","👟","New Balance","New Balance 574","Footwear",2199,19,4.7,85,"Retro everyday sneaker with a cushioned midsole.",{Type:"Sneakers",Style:"Retro runner"}),
P(28,6,"sneaker3","👟","ASICS","ASICS Gel-Contend Running Shoes","Footwear",1299,26,4.4,71,"Entry-level running shoe with gel cushioning.",{Type:"Running shoes",Cushioning:"Gel"}),
P(29,7,"laptop","💻","Apple","Apple MacBook Air","Electronics",21999,7,4.9,91,"Thin and light laptop for study, work and creative apps.",{Type:"Laptop",OS:"macOS"}),
P(30,7,"mouse","🖱️","Logitech","Logitech MX Master 3S Wireless Mouse","Electronics",1899,25,4.8,82,"Ergonomic wireless mouse with quiet clicks for long work days.",{Type:"Wireless mouse",Clicks:"Quiet"}),
P(31,7,"keyboard","⌨️","Logitech","Logitech MX Keys Wireless Keyboard","Electronics",2299,15,4.7,75,"Low-profile wireless keyboard with backlit keys.",{Type:"Wireless keyboard",Backlit:"Yes"}),
P(32,7,"camera","📷","Canon","Canon EOS R50 Mirrorless Camera","Electronics",15999,5,4.8,69,"Compact mirrorless camera for photos and vlogging.",{Type:"Mirrorless camera",Lens:"Interchangeable"}),
P(33,7,"controller","🎮","Sony","Sony DualSense Wireless Controller","Electronics",1499,31,4.8,87,"PlayStation 5 controller with haptic feedback.",{Type:"Game controller",Works_with:"PlayStation 5"}),
P(34,7,"laptop2","💻","HP","HP Pavilion Laptop","Electronics",13999,10,4.4,63,"Everyday Windows laptop for study and home use.",{Type:"Laptop",OS:"Windows"}),
P(35,8,"headphones","🎧","Sony","Sony WH-1000XM5 Wireless Headphones","Electronics",6999,12,4.9,94,"Over-ear wireless headphones with active noise cancelling.",{Type:"Over-ear",Noise_cancelling:"Yes",Connection:"Bluetooth"}),
P(36,8,"earbuds","🎧","Apple","Apple AirPods Pro","Electronics",4799,21,4.8,96,"Wireless earbuds with active noise cancellation.",{Type:"Earbuds",Noise_cancelling:"Yes"}),
P(37,8,"speaker","🔊","JBL","JBL Flip Portable Bluetooth Speaker","Electronics",2199,29,4.7,89,"Portable waterproof Bluetooth speaker with punchy sound.",{Type:"Portable speaker",Waterproof:"Yes"}),
P(38,8,"headphones2","🎧","Beats","Beats Studio Pro Wireless Headphones","Electronics",6499,11,4.6,78,"Wireless over-ear headphones with noise cancelling.",{Type:"Over-ear",Noise_cancelling:"Yes"}),
P(39,8,"earbuds","🎧","Samsung","Samsung Galaxy Buds","Electronics",2299,23,4.5,76,"True wireless earbuds with a charging case.",{Type:"Earbuds",Connection:"Bluetooth"}),
P(40,9,"kitchen","🍟","Philips","Philips Air Fryer","Home & Living",2499,14,4.7,88,"Cook crispy meals with little or no oil.",{Type:"Air fryer",Use:"Frying, baking, roasting"}),
P(41,9,"coffee","☕","Nespresso","Nespresso Vertuo Pop Coffee Machine","Home & Living",2999,13,4.6,80,"Capsule coffee machine for espresso and larger cups.",{Type:"Capsule coffee machine"}),
P(42,9,"kitchen","🫖","Russell Hobbs","Russell Hobbs Electric Kettle","Home & Living",599,38,4.5,72,"Fast-boil electric kettle for the kitchen.",{Type:"Electric kettle"}),
P(43,9,"coffee","☕","Bialetti","Bialetti Moka Express","Home & Living",649,27,4.8,85,"The classic stovetop espresso maker.",{Type:"Stovetop espresso maker",Use:"Gas and electric hobs"}),
P(44,10,"serum","🧴","The Ordinary","The Ordinary Vitamin C Suspension","Beauty",289,40,4.5,90,"Vitamin C serum for brighter-looking skin.",{Type:"Serum",Skin:"Most skin types"}),
P(45,10,"cream","🧴","CeraVe","CeraVe Moisturising Cream","Beauty",399,34,4.8,92,"Rich daily moisturiser for dry skin.",{Type:"Moisturiser",Skin:"Dry"}),
P(46,10,"skincare","🌞","La Roche-Posay","La Roche-Posay Anthelios SPF50+ Sunscreen","Beauty",449,30,4.8,87,"High-protection facial sunscreen for daily use.",{Type:"Sunscreen",SPF:"50+"}),
P(47,10,"serum","🧴","L'Oréal Paris","L'Oréal Paris Revitalift Hyaluronic Acid Serum","Beauty",379,36,4.6,79,"Hyaluronic acid serum for plumper, hydrated-looking skin.",{Type:"Serum",Key_ingredient:"Hyaluronic acid"}),
P(48,10,"makeup","💄","Maybelline","Maybelline Lash Sensational Mascara","Beauty",189,70,4.6,83,"Volumising mascara for fuller-looking lashes.",{Type:"Mascara"}),
P(49,10,"soap","🧼","NIVEA","NIVEA Creme Tin","Beauty",89,90,4.7,76,"Classic all-purpose moisturising cream in the blue tin.",{Type:"Cream",Use:"Face, hands and body"}),
P(50,10,"perfume","🌸","Calvin Klein","Calvin Klein CK One Eau de Toilette","Beauty",899,22,4.6,70,"A fresh, unisex fragrance classic.",{Type:"Eau de toilette",Style:"Unisex"}),
P(51,10,"soap","🫧","Garnier","Garnier Micellar Cleansing Water","Beauty",109,64,4.5,67,"Gentle cleanser and make-up remover.",{Type:"Micellar water",Use:"Cleansing, make-up removal"})];
const REVIEWS=[{n:"Thandi M.",t:"Great quality and quick delivery. Would buy again.",s:5},{n:"Sipho K.",t:"Good value for the price. Packaging was neat.",s:4},{n:"Aisha P.",t:"As described. Seller replied fast to my question.",s:5}];
