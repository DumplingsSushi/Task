import mongoose from 'mongoose';

const connect = mongoose.connect("mongodb+srv://ujjwaltiga:sampledata@task.aradpur.mongodb.net/?appName=Task")

connect.then(() =>{
    console.log("Database connected !!!");
})
.catch((err)=>{
    console.log(err)
})

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    email:{
        type:String,
        require:true
    },
    password:{
        type:String,
        require:true
    }       
});

const taskSchema = new mongoose.Schema({
    userId:{
        type:String,
        require:true
    },
    title:{
        type:String,
        require:true
    },
    description:{
        type:String,   
        require:true
    },
    date:{
        type:Date,
        require:true
    },
    dueDate:{
        type:Date,
        require:true    
    },
    status:{
        type:Boolean,
        default:false    
    }
});

const User = mongoose.model("User" ,userSchema);   
const Task = mongoose.model("Task" ,taskSchema); 
export {User,Task};