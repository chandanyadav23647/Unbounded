const mongoose=require("mongoose");
const listings=require("./models/list.js");
async function main(){
	await mongoose.connect("mongodb://127.0.0.1:27017/airBNB");
}


	
let users=[
	{
		title:"Antillia",
		description:"Wonderful and gogeous villa",
		price:5000,
image:{
		filename:"listingImage",
url:"https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",	
},
		location:"Mubai",
		country:"India"
	},
	{
		title:"Peter's villa",
		description:"Mind blowing views of sunrise and large swimming pool",
		price:2000,
image:{
		filename:"listingImage",
url	:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
},
		location:"Kerala",
		country:"India"
	},
	{
		title:"2bhk apartment",
		description:"Beautiful apartment with all facility.",
		price:2500,
image:{
		filename:"listingImage",
url:"https://plus.unsplash.com/premium_photo-1676321046262-4978a752fb15?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
},	
		location:"Goa",
		country:"India"
	},
	{
		title:"1bhk apartment",
		description:"it is located near famous zuhu beach and get sea beach view from gallery.",
		price:1400,
image:{
		filename:"listingImage",
url:"https://images.unsplash.com/photo-1780950029737-e83d23ca24b0?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
},
		location:"Mumbai",
		country:"India"
	},
	{
		title:"Raj palace",
		description:"Feel like royal person with king Raj palace",
		price:100000,
image:{
		filename:"listingImage",
url:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1884&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
},
		location:"Assam",
		country:"India"
	},
	{
		title:"Victoria palace",
		description:"Old heritage archituture with beautiful garden.",
		price:8000,
image:{
		filename:"listingImage",
url:"https://images.unsplash.com/photo-1772360403520-06e1b50f82eb?q=80&w=1897&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
},
		location:"Washigton",
		country:"USA"
	},
	{
		title:"Leo palace",
		description:"Great white doom.",
		price:10000,
image:{
		filename:"listingImage",
url:"https://images.unsplash.com/photo-1706192878987-f893eb8cd632?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
},
		location:"Château de Versailles, Versailles",
		country:"France"
	},
	{
		title:"Buckingham Palace",
		description:"One of the beautiful architeture",
		price:3000,
image:{
		filename:"listingImage",
url:"https://images.unsplash.com/photo-1582581388879-65cdb825ec67?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
},
		location:"London SW1A 1AA",
		country:"London"
	},
	{
		title:"Palace Square",
		description:"Russian heritage palace with beautiful environemant.",
		price:13000,
image:{
		filename:"listingImage",
url:"https://images.unsplash.com/photo-1554844344-c34ea04258c4?q=80&w=2127&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
},
		location:"2, Sankt-Peterburg",
		country:"Russia"
	},
	{
		title:"Birlla house",
		description:"Morden design and archituture.",
		price:4000,
image:{
		filename:"listingImage",
url:"https://plus.unsplash.com/premium_photo-1748265794414-32c3a7fcd5a3?q=80&w=1925&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
},
		location:"Pune",
		country:"India"}
];

main().then(async ()=>{
	console.log("connected to DB");

try{
	let data=users.map((obj)=>({...obj,owner:'6b0d9997228d957f0eeeaf70'}));
	await listings.deleteMany({});
	let result=await listings.insertMany(data);
	console.log(result);
}catch(err){
	console.log("Insertion error: ",err);
}finally{
	mongoose.disconnect();
}

}).catch((err)=>{
	console.log("connection error: ",err);
});


