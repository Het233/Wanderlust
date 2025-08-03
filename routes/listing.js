const express=require("express");
const router=express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing=require("../models/listing.js");
const {isLoggedIn, isOwner,validateListing}=require("../middleware.js");
const listingController=require("../controllers/listings.js");  
const multer  = require('multer')
const {storage}=require("../cloudConfig.js");
const upload = multer({storage});


//Index Route
//Create Route
router.route("/")
    .get(wrapAsync(listingController.index))
    .post(isLoggedIn,validateListing,upload.single('listing[image][url]'),wrapAsync(listingController.createListing)); 
// router.get("/",wrapAsync(listingController.index));
// router.post("/",isLoggedIn,validateListing,wrapAsync(listingController.createRoute));


//New Route
router.get("/new",isLoggedIn,listingController.renderNewForm);

//Show Route
//Update Route
//Delete Route
router.route("/:id")
    .get(wrapAsync(listingController.showRoute))
    .put(isLoggedIn,isOwner,validateListing,upload.single('listing[image][url]'),wrapAsync(listingController.updateRoute))
    .delete(isLoggedIn,isOwner,wrapAsync(listingController.deleteRoute));
// router.get("/:id",wrapAsync(listingController.showRoute));
// router.put("/:id",isLoggedIn,isOwner,validateListing,wrapAsync(listingController.updateRoute));
// router.delete("/:id",isLoggedIn,isOwner,wrapAsync(listingController.deleteRoute));


//Edit Route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.renderEditForm));
 
module.exports=router;