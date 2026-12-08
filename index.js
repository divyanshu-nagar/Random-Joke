import express from "express";
import axios from "axios";

const app = express();

app.use(express.static("styles"));

const port = process.env.PORT || 3000;
app.get("/", (req,res)=>{
    res.render("index.ejs" , {
        joke : null,
        category : null
    });
})
app.get("/get-joke", async (req,res)=>{
try{
   const result = await axios.get("https://v2.jokeapi.dev/joke/Any?type=single&safe=true"); 
   res.render("index.ejs", {
    joke : result.data.joke ,
    category : result.data.category
   });
}
catch (error) {
    console.log(error.message);
    res.status(500).send(error.message);
} 
});

app.listen(port, ()=>{
    console.log(`Server started on port ${port}.`);
});