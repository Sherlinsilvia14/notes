const express=require("express");
const mongoose=require("mongoose");
const app=express();
app.use(express.json());

mongoose.connect("mongodb+srv://sherlinsilviaa23aim:sherlin14@cluster0.zsi0q.mongodb.net/?appName=Cluster0")
.then(()=>{
    console.log("connected to db");
})
.catch((err)=>{
    console.log(err);
});

const noteschema=new mongoose.Schema({
    title:String,
    content:String
});

const notes=mongoose.model("notes",noteschema);

app.get("/notes",async(req,res)=>{
    const n=await notes.find();
    res.json(n);
});

app.get("/notes/:id",async(req,res)=>{
    const n=await notes.findById(req.params.id);
    if(!n){
        return res.status(404).json({
            message:"Not found"
        });
    }
    res.json(n);
});

app.post("/notes",async(req,res)=>{
    const nn=new notes({
        title:req.body.title,
        content:req.body.content
    });
    await nn.save();
    res.status(201).json({
        message:"Added",
        data:nn
    });
});

app.put("/notes/:id",async(req,res)=>{
    const n=await  notes.findByIdAndUpdate(req.params.id,req.body,{new:true});
    if(!n){
        return res.status(404).json({
            message:"Not found"
        });
    }
    res.json({
        message:"Updated"
    });
});

app.delete("/notes/:id",async(req,res)=>{
    const n=await notes.findByIdAndDelete(req.param.id);
    if(!n){
        return res.status(404).json({
            message:"Not found"
        });
    }
    res.json({
        message:"Deleted"
    });
});

app.listen(5000,()=>{
    console.log("Server running on port 5000");
})