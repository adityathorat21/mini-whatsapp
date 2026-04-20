const express = require("express");
const app = express();
const path = require("path");
const Chat = require("./models/chat.js");
const mongoose = require("mongoose");
const methodOverride = require("method-override");

app.set("views", path.join(__dirname,"views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended:true}));  
app.use(methodOverride("_method"));

main()
.then(()=>{
    console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp ');
}

app.get("/chats/new", (req,res) => {
    res.render("new.ejs");
});
app.post("/chats", (req,res) => {
    let {from,to,msg} = req.body;
    let newChat = new Chat({
        from:from,
        to:to,
        msg:msg,
        created_at: new Date()
    });
    newChat.save().then(res=>{
        console.log("chat was saved");
    }).catch(err=>{console.log(err);})
    
    // OR USE THIS INSTEAD OF ABOVE TO INSERT INTO DB
    // Chat.insertMany({
    //     from:from,
    //     to:to,
    //     msg:msg,
    //     created_at: new Date()
    // });
    res.redirect("/chats");
}); 

app.get("/chats/:id/edit", async (req,res) => {
    let {id} = req.params;
    const chat = await Chat.findById(id);
    // res.send(chat);
    res.render("edit.ejs", {chat});  
});
app.put("/chats/:id", async (req,res) => {
    let {id} = req.params;
    let {msg:newMsg} = req.body;
    const updatedChat = await Chat.findByIdAndUpdate(
        id, 
        {msg:newMsg},
        {runvalidators:true, new:true}
    );

    // OR USE THIS INSTEAD ABOVE TO UPDATE CHAT
    // await Chat.updateOne({_id:id},{msg:newMsg});
    res.redirect("/chats");
});

app.delete("/chats/:id", async (req,res) => {
    let {id} = req.params;
    const delChat = await Chat.findByIdAndDelete(id);
    console.log(delChat);

    //OR USE THIS TO DELETE THE CHAT
    // await Chat.deleteOne({_id:id});
    res.redirect("/chats");

})

app.get("/", (req,res)=>{
    res.send("route working");
});

app.get("/chats", async (req,res)=>{
    let chats = await  Chat.find();
    res.render("index.ejs", {chats});
});

app.listen(8080, ()=>{
    console.log("server listning at port 8080");
});