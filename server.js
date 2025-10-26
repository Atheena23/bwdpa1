const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();
const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI,{useNewUrlParser:true,useUnifiedTopology:true})
.then(()=>console.log('Mongodb connected'))
.catch(err=>console.log('Db error:',err));

const TaskSlot = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    age:{
        type: Number,
        required: true,
        min: 1,
        max: 100
    },
    course: {
        type: String,
        required: true
    },
    year:{
        type: Number,
        required: true
    },
    status :{
        type: String,
        default: "active"
    }
});
const TaskSchema = mongoose.model("TaskSchema",TaskSlot);

app.post('/api/students',(req,res)=>{
    const {name,age,course,year} = req.body;

    if(!name||course==null||!age||!year){
        res.status(400).json({message:'Name, age, course and year are required.'})
    }
    const TaskItem = new TaskSchema({name,course,age,year});
    TaskItem.save()
    .then(savedItem => res.status(201).json({message: 'Items saved successfully:',item: savedItem}))
    .catch(err=>res.status(500).json({message:'Error:',error:err.message}))
})

app.get('/api/students',(req,res)=>{
    TaskSchema.find()
    .then(items=> {
        res.json(items)
    })
    .catch(err=>{
        res.status(err)
    })
});

const PORT = process.env.PORT||3003;
app.listen(PORT,()=>{
    console.log(`Server running on ${PORT}`)
});

