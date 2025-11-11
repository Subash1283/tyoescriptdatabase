import dotenv from "dotenv";
import app from "./app.js";

const port = process.env.PORT || 5000;
dotenv.config();

app.listen(port,()=>{
    console.log("The server is running at "+port);

});



