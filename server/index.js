let express=require("express");
let mongoose=require("mongoose");
let cors=require("cors");
const enquiryRouter = require("./App/routes/web/enquiryRoutes");
require('dotenv').config();
let app=express();
app.use(cors());
app.use(express.json());

//Routes
app.use("/api/website/enquiry",enquiryRouter);

//connect to mongoDB
mongoose.connect(process.env.DBurl).then(()=>{
    console.log("Connected to mongoDB");
    app.listen(process.env.PORT || 3000, ()=>{
        console.log('Server is running');
    });
}).catch((err)=>{
    console.log(err)
});