const express = require("express");
const router = express.Router();
const wrapAsync=require("../utils/wrapAsync.js");

const {isLoggedIn,isOwner,validateListing}=require("../middleware.js");
const listingController=require("../controllers/listings.js")
const multer  = require('multer');
const{storage}=require("../cloudConfig.js");
const upload = multer({storage})



//index route
router.get("/", wrapAsync(listingController.index));
//New route
router.get("/new", isLoggedIn,listingController.renderNewForm)

//create route
router.post("/",
     isLoggedIn,
    upload.single('listing[image]'),
        validateListing,
    wrapAsync(listingController.createListing)
);


//show route
router.get("/:id", wrapAsync(listingController.showListing));

//edit route
router.get("/:id/edit",  isLoggedIn,  isOwner,wrapAsync(listingController.renderEditForm))

//Update route
router.put("/:id",
      isLoggedIn,
      isOwner,
      upload.single('listing[image]'),
     validateListing,
    wrapAsync(listingController.updateListing))
//Delete route
router.delete("/:id", isLoggedIn,  isOwner, wrapAsync(listingController.destroyListing))

module.exports=router;