const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: {
        type: String,
        require: true,
    },
    description: String, 
    image: {
        type: String,
        //this is for setting the defaule 
        default: "https://unsplash.com/photos/two-doors-on-a-brick-building-with-windows-5duSQx_3qI4",
        //this is given when the image is not available then we give a our default image
        set: (v) => v === "" ? 
        "https://unsplash.com/photos/two-doors-on-a-brick-building-with-windows-5duSQx_3qI4": v,
    },
    price: Number,
    location: String,
    country: String,
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;