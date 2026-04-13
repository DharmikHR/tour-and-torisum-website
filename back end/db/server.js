const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const bcrypt = require('bcrypt');
const cors = require('cors');

const app = express();
const PORT =  3000;


// MongoDB Connection (REPLACE with your actual connection string)
mongoose.connect('mongodb://localhost:27017/travel')
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

// User Schema (Model)
const userSchema = new mongoose.Schema({
    first_name : {type: String, required: false},
    middle_name : {type: String, required: false},
    last_name : {type: String, required: false},
    gender: { type: String, required: false },
    birth_date: { type: String, required: false},
    address: { type: String, required: false},
    phone: { type: String, required: false, unique: false},
    email: {type: String, required: false}, 
    password: { type: String, required: false },
    birth_place : {type: String, required: false}, // Used for password recovery
    nickname : {type: String, required: false}, // Used for password recovery
});

const orderSchema = new mongoose.Schema({
    name : {type: String, required: false},
    tourname : {type: String, require: false},
    tmember : {type: String, required: false},
    pphone : {type: String, required: false},
    eemail : {type: String, required: false}
});

const questionSchema =  new mongoose.Schema({
    question : {type: String, required:false}  
})

const Order = mongoose.model('Order', orderSchema);
const Question = mongoose.model('Question', questionSchema);


// Password Hashing Middleware
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (err) {
        return next(err);
    }
});


const User = mongoose.model('User', userSchema);
console.log(User);


app.use(cors());  
app.use(express.json())
app.use(bodyParser.json());

// Registration Route
app.post('/register', async (req, res) => {
    const {first_name, middle_name, last_name, gender, birth_date, address, phone, email, password, birth_place, nickname} = req.body;

    try {
        const newUser = new User({first_name, middle_name, last_name, gender, birth_date, address, phone, email, password, birth_place, nickname});
        await newUser.save();
        res.json({ success: true });
    } catch (error) {
        console.error("Registration error:", error);    
        if (error.code === 11000) { // Duplicate key error
            const duplicateField = Object.keys(error.keyValue)[0];
            return res.status(400).json({ success: false, message: `The ${duplicateField} is already taken.` }); // Return here!
        } else if (error.name === 'ValidationError') {
            return res.status(400).json({ success: false, message: error.message }); // Return here!
        } else {
            return res.status(500).json({ success: false, message: 'An error occurred during registration.' }); // Return here!
        }
    }
});

// Example Login route (Add this later)
app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    console.log(password)

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid email or password' });
        }

        const isMatch = await bcrypt.compare(password, user.password); // Compare password hashes
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid email or password' });
        }

        // If login is successful, you might want to create a JWT token here
        res.json({ success: true, message: "Login successful", username: user.first_name }); // Successful Login
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ success: false, message: 'An error occurred during login' });
    }
});

// for order
app.post('/order', async (req, res) => {
    const {name,tourname, tmember, pphone, eemail} = req.body;

    try {
        const newOrder = new Order({ name, tourname, tmember, pphone, eemail });
        await newOrder.save();
        res.json({ success: true });
    } catch (error) {
        console.error("Order error:", error);    
        if (error.code === 11000) { // Duplicate key error
            const duplicateField = Object.keys(error.keyValue)[0];
            return res.status(400).json({ success: false, message: `The ${duplicateField} is already taken.` }); // Return here!
        } else if (error.name === 'ValidationError') {
            return res.status(400).json({ success: false, message: error.message }); // Return here!
        } else {
            return res.status(500).json({ success: false, message: 'An error occurred while placing you Order.' }); // Return here!
        }
    }
});


// for forget passowrd
app.post('/forget', async (req, res) => {
    let { email, birth_place, nickname, cpassword } = req.body;
    console.log('this is')
    try {
        email = email.trim()
        birth_place = birth_place.trim()
        nickname = nickname.trim()
        const user = await User.findOne({ email, birth_place, nickname });

        if (!user) {
            return res.status(401).json({ success: false, message: 'Recovery info is incorrect.' });
        }
        user.password = cpassword
        await user.save();

        res.json({ success: true, message: 'Password updated successfully.' });

    } catch (error) {
        console.error("Error during password recovery:", error);
        res.status(500).json({ success: false, message: 'Internal server error.' });
    }
});


// for asking queston
app.post('/question', async (req, res) => {
    const question = req.body;

    try {
        const newquestion = new Question(question);
        await newquestion.save();
        res.json({ success: true });
    } catch (error) {
        console.error("question error:", error);    
        if (error.code === 11000) { // Duplicate key error
            const duplicateField = Object.keys(error.keyValue)[0];
            return res.status(400).json({ success: false, message: `The ${duplicateField} is already taken.` }); // Return here!
        } else if (error.name === 'ValidationError') {
            return res.status(400).json({ success: false, message: error.message }); // Return here!
        } else {
            return res.status(500).json({ success: false, message: 'An error occurred while asking question' }); // Return here!
        }
    }
});



app.listen(PORT, () => console.log('Server running'))


    