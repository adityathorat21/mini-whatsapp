const mongoose = require("mongoose");
const chat = require("./models/chat.js");

main()
.then(()=>{
    console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp ');
}

let allChats = [
    {
        from:"priya",
        to:"riya",
        msg:"send me notes",
        created_at:new Date()
    },
    {
        from:"rohit",
        to:"mohit",
        msg:"teach me JS callbacks",
        created_at:new Date()
    },
    {
        from:"amit",
        to:"sumit",
        msg:"revise me dsa",
        created_at:new Date()
    },
    {
        from:"neha",
        to:"priya",
        msg:" lets group study",
        created_at:new Date()
    },
    {
        from:"tony",
        to:"peter",
        msg:"6_7",
        created_at:new Date()
    }
];

chat.insertMany(allChats);