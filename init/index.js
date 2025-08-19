const mongoose=require("mongoose");
const initData=require("./data.js");
const Listing=require("../models/listing.js");
main()
.then (() => {
    console.log("connected to DB");

}).catch((err)=>{
    console.log(err);
});
async  function main()  {
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust')
    
}
const initDB = async () => {
  try {
    await Listing.deleteMany({});
    console.log("Deleted existing listings.");

    const ownerId = new mongoose.Types.ObjectId("68a19773126ef40d1aa1f2de");

    initData.data = initData.data.map((obj) => ({
      ...obj,
      owner: ownerId,
      geometry: obj.geometry || {
        type: 'Point',
        coordinates: [0, 0] // Default fallback
      }
    }));

    await Listing.insertMany(initData.data);
    console.log("Data was initialized.");
  } catch (err) {
    console.error("Error during DB init:", err);
  }
};

initDB();