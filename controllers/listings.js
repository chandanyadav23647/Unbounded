const listings=require("../models/list.js");
const ExpressError=require("../ExpressError.js");
const mbxGeoCoding=require("@mapbox/mapbox-sdk/services/geocoding");
const geocodingClient = mbxGeoCoding({ accessToken: process.env.MAP_TOKEN});

module.exports.showListings=async (req,res)=>{
	    let datas= await listings.find({});
    res.render("listings/listings",{datas});
}

module.exports.renderNewForm=(req,res)=>{
	res.render("listings/newListings");
}

module.exports.addNewListings=async (req,res)=>{
	// console.log("REQ BODY:",req.body.Listings);
	let response=await 
	geocodingClient.forwardGeocode({
	  query: req.body.Listings.location,
  	  limit: 1
	}).send()

	// console.log(response.body.features[0].geometry);
	let newListing=new listings(req.body.Listings);
    newListing.owner=req.user._id;
	if(typeof req.file !=="undefined"){
	let url=req.file.path;
		let filename=req.file.filename;
		newListing.image={url,filename};	
	}
	newListing.geometry=response.body.features[0].geometry;
    // console.log("Successfully added one listings: ",newListing);
    let results=await newListing.save();
    // console.log("Successfully added one listings: ",results);
    req.flash("success","New Listings Get Created!.");
    res.redirect("/listings");
}

module.exports.renderEditForm= async(req,res)=>{
	let {id}=req.params;
    let data=await listings.findById({_id:id});
    if(!data){
	        req.flash("error","Requested listings try to edit doesn't exists.");
        res.redirect("/listings");
    }else{
			let image=data.image.url;
			image=image.replace("/upload","/upload/ar_2.0,c_fill,h_200,g_auto,f_auto,q_auto");
	        res.render("listings/edit",{data,image});
    }
}

module.exports.updateListings= async(req,res)=>{
	let response=await
    geocodingClient.forwardGeocode({
	      query: req.body.Listings.location,
      limit: 1
    }).send()
 
	let {id}=req.params;
    let Listings=req.body.Listings;
	if(typeof req.file !=="undefined"){
		let filename=req.file.filename;
		let url=req.file.path;
		Listings.image={url,filename};
	}
	// console.log("RAW DATA: ",Listings);
	Listings.geometry=response.body.features[0].geometry;
    let results=await listings.findByIdAndUpdate(id,Listings,{returnDocument:"after"});
    // console.log(results);
    req.flash("success","Listings get updated. ");
    res.redirect(`/listings/${id}/details`);
}

module.exports.destroyListings= async(req,res)=>{
    let {id}=req.params;
    if(!id){
	   throw new ExpressError(400,"Invalid id");
    }
    let results=await listings.findByIdAndDelete(id);
    // console.log("One listings get deleted: ",results);
    req.flash("success","Listings Get Deleted.");// changes
    res.redirect("/listings");
}

module.exports.showDetailsListings= async(req,res)=>{
        let {id}=req.params;
    let data=await listings.findById({_id:id}).populate({path:"review",populate:{path:"author"}}).populate("owner");
    if(!data){
	        req.flash("error","Requested Listings Doesn't Exists.");
        res.redirect("/listings");
    }else{
	        res.render("listings/detail",{data});
    }
}

module.exports.updateImage=async (req,res)=>{
	let {id}=req.params;
	if(req.file){
		let url=req.file.path;
		let filename=req.file.filename;
		await listings.findByIdAndUpdate(id,{image:{url,filename}});
		res.redirect(`/listings/${id}/details`);	
	}

}

module.exports.filterListings= async (req,res)=>{
	let {category}=req.query;
	let datas=await listings.find({category:category});
	if(typeof datas !=="undefined" && datas.length>0){
		res.render("listings/filter",{datas});	
	}else{
		req.flash("error","Requested listings try to find  currently unable but sooner it get available.");
        res.redirect("/listings");
	}
}
