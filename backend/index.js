import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors';
import bcrypt from "bcryptjs";
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import { User,Task } from './config.js';
import jwt from 'jsonwebtoken';

const app = express();

app.use(express.json());

const corsOptions = {
    origin: 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
};

app.use(cors(corsOptions));

app.use(cookieParser());

const PORT = process.env.PORT || 5000;

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "Access denied. No token provided." });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(403).json({ error: "Invalid or expired token" });
  }
};


app.post('/signup', async (req,res)=>{
    
    try{
        const {name,email,password} = req.body;
        if(!name || !email || !password){
            return res.status(422).json({error:"Please fill all the fields"});
        }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: "User already exists" });
        }
        const salt = await bcrypt.genSalt(10); // generate salt
        const hashedpassword = await bcrypt.hash(password, salt);
        const newUser = new User({name,email,password:hashedpassword});
        await newUser.save();
        const token = jwt.sign({ id: newUser._id, name: newUser.name, email: newUser.email },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );
        res.status(201).json({message:"User registered successfully" , token});
    }
    catch(err){
        console.error("Signup Error", err);
        res.status(500).json({error:"Failed to register"}); 
    }
});

app.post('/login', async (req,res)=>{
    try{
        const {email,password} = req.body;
        if(!email || !password){
            return res.status(422).json({error:"Please fill all the fields"});
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ error: "Invalid email or password" });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: "Invalid email or password" });
        }
        const token = jwt.sign({ id: user._id, name: user.name, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        res.status(200).json({ message: "Login successful", token });
    }
    catch(err){
        console.error("Login Error", err);
        res.status(500).json({error:"Login failed"});
    }
})

app.get('/edit/:id', verifyToken , async(req,res) =>{
    try{
        const user = await User.findById(req.params.id).select('-password');
        if(!user){
            return res.status(404).json({error:"User not found"});
        }
        res.status(200).json({name: user.name, email: user.email});
    }
    catch(err){
        console.log("Error fetching user details", err);
        res.status(500).json({error:"Failed to fetch user details"});
    }  
});

app.put('/edit/:id', verifyToken , async(req,res) =>{
    try{
        const {name,email,password} = req.body;
        const salt = await bcrypt.genSalt(10);
        const hashedpassword = await bcrypt.hash(password, salt);
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            { name, email, password: hashedpassword },
            { new: true }
        );
        if(!updatedUser){
            return res.status(404).json({error:"User details not found"});
        }
        res.status(200).json({message:"User details updated successfully"});
    }
    catch(err){
        console.error("Error updating user", err);
        res.status(500).json({error:"Failed to update user details"});
    }
});

app.post('/addtask/:id',verifyToken ,async(req,res) => {
    try{
        const {title,description,date,dueDate,status} = req.body;
        const newTask = new Task({
            userId: req.params.id,
            title,
            description,
            date,
            dueDate,
            status
        });
        await newTask.save();
        res.status(201).json({message:"Task added successfully" });

    }
    catch(err){
        console.error("Error adding task", err);
        res.status(500).json({error:"Failed to add task" });
    }
});

app.get('/tasks', verifyToken , async(req,res) =>{
    try{
        const tasks =  await Task.find({userId: req.user.id});
        res.status(200).json(tasks);
    }
    catch(err){
        console.error("Error fetching tasks", err);
        res.status(500).json({error:"Failed to fetch tasks"});
    }   
});

app.delete('/del/:id', verifyToken , async(req,res) =>{ 
    try{
        const deletedTask = await Task.findByIdAndDelete(req.params.id);
        if(!deletedTask){
            return  res.status(404).json({error:"Task not found"});
        }
        res.status(200).json({message:"Task deleted successfully"});
    }  
    catch(err){
        console.error("Error deleting task", err);
        res.status(500).json({error:"Failed to delete task"});
    }   
});

app.put('/complete/:id', verifyToken , async(req,res) =>{
    try{
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            { status: true },
            { new: true }
        );  
        if(!updatedTask){
            return res.status(404).json({error:"Task not found"});
        }
        res.status(200).json({message:"Task marked as complete"});
    }
    catch(err){
        console.error("Error marking task as complete", err);
        res.status(500).json({error:"Failed to mark task as complete"});
    }   
});

app.put('/incomplete/:id', verifyToken , async(req,res) =>{
    try{
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            { status: false },
            { new: true }
        );  
        if(!updatedTask){
            return res.status(404).json({error:"Task not found"});
        }
        res.status(200).json({message:"Task marked as Incomplete"});
    }
    catch(err){
        console.error("Error marking task as Incomplete", err);
        res.status(500).json({error:"Failed to mark task as Incomplete"});
    }   
});

app.put('/edit-task/:id', verifyToken , async(req,res) =>{
    try{
        const {title,description,date,dueDate,status} = req.body;
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            { title,description,date,dueDate,status },
            { new: true }
        );
        if(!updatedTask){
            return res.status(404).json({error:"Task not found"});
        }
         res.status(200).json({message:"Task updated successfully"});
    }
    catch(err){
        console.error("Error updating task", err);
        res.status(500).json({error:"Failed to update task"});
    }
});

app.get('/', (req,res) =>{
    res.send('Well This Is A Start')
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});