// import express from 'express';
// import cors from 'cors';
// import connectDB from './DB/db.js'; // Import the DB connection
// import 'dotenv/config'; // Load environment variables
// import User from './model/User.js';


// const app = express();
// const PORT = process.env.PORT || 6000;  // ✅ use process.env

// // Middleware
// app.use(express.json());

// // Enable CORS
// app.use(cors()); 

// // Connect to Database
// connectDB();

// // Temporary in-memory store for OTPs
// const otpStore = {};

// // Sample route
// app.post("/api/signup", async(req, res) => {

//   console.log("Received Signup Request:", req.body);
//   const { email, username, password} = req.body;

//   if (!email || !username || !password) {
//     return res.status(400).json({ message: "All fields,are required." });
//   }

//   const existingUser = await User.findOne({ $or: [{ email }, { username }] });
//   if (existingUser) {
//     return res.status(400).json({ message: "Email or Username already exists" });
//   }

//     const newUser = new User({ username, email, password});
//       await newUser.save();
//       console.log("Saved User:", newUser); // Debug log
      
//       res.status(201).send("User signed up successfully");
// });

// // 📌 Verify OTP & Create User
// // app.post("/api/verify-otp", async (req, res) => {
// //   const { email, otp, username, password} = req.body;

// //   console.log("Received Verify OTP Request:", req.body); // Debug log

// //   if (otpStore[email] === otp) {
// //     try {
// //       if (!email || !username || !password) {
// //         return res.status(400).send("All fields, including a non-empty category array, are required.");
// //       }

// //       const existingUser = await User.findOne({ $or: [{ email }, { username }] });

// //       if (existingUser) {
// //         return res.status(400).send("Email or Username already exists");
// //       }

// //       const newUser = new User({ username, email, password});
// //       await newUser.save();
// //       console.log("Saved User:", newUser); // Debug log

// //       delete otpStore[email];
// //       res.status(201).send("User signed up successfully");
// //     } catch (error) {
// //       console.error("Error signing up user:", error);
// //       res.status(500).send("Error signing up user");
// //     }
// //   } else {
// //     res.status(400).send("Invalid OTP");
// //   }
// // });

// //  User Login
// app.post("/api/login", async (req, res) => {
//   const { email, password } = req.body;
//   try {
//     const user = await User.findOne({ email, password });
//     if (user) {
//       res.status(200).json({ user });
//     } else {
//       res.status(400).json({ message: "Invalid email or password" });
//     }
//   } catch (error) {
//     console.error("Error logging in user:", error);
//     res.status(500).json({ message: "Error logging in user", error: error.message });
//   }
// });

// // Start server
// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
import express from 'express';
import cors from 'cors';
import connectDB from './DB/db.js';
import 'dotenv/config';
import User from './model/User.js';
import multer from 'multer';
import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url'; // Import necessary modules for ES6 pathing

const app = express();
const PORT = process.env.PORT || 6000;

// --- FIX for __dirname in ES Modules ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// ---

// Middleware
app.use(express.json());
app.use(cors());
connectDB();

const upload = multer({ dest: 'uploads/' });

// --- Your User Routes (Unchanged) ---
app.post("/api/signup", async (req, res) => { /* ... */ });
app.post("/api/login", async (req, res) => { /* ... */ });

// --- Prediction Endpoint (Updated) ---
app.post('/predict', upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No image file uploaded' });
    }

    const imagePath = req.file.path;

    // ================== CORRECTED PATH ==================
    // The '..' has been removed because 'retinopathy' is in the same directory as 'server.js'
    // ✅ Direct absolute path
    const pythonPath = "D:\\DiabeticRetinopathy\\DeepVision-oversampling\\test.py";

    // ====================================================

    // This debug log will now print the correct path
    console.log(`[DEBUG] Attempting to find Python script at: ${pythonPath}`);

    if (!fs.existsSync(pythonPath)) {
        return res.status(500).json({ error: 'Server configuration error: Python script not found.' });
    }

    const pythonProcess = spawn('python', [pythonPath, imagePath]);

    let outputData = '';
    let errorData = '';

    pythonProcess.stdout.on('data', (data) => {
        outputData += data.toString();
    });

    pythonProcess.stderr.on('data', (data) => {
        errorData += data.toString();
    });

    pythonProcess.on('close', (code) => {
        fs.unlink(imagePath, (err) => {
            if (err) console.error('Failed to delete temporary image file:', err);
        });

        if (errorData) {
            console.error('Python stderr:', errorData);
        }

        if (code !== 0) {
            console.error(`Python script exited with code ${code}`);
            return res.status(500).json({ error: 'Prediction script failed.', details: errorData });
        }

        try {
            const result = JSON.parse(outputData.trim());
            
            if (result.error) {
                console.error("Error from Python script:", result.error);
                return res.status(500).json({ error: result.error });
            }
            res.json(result);
        } catch (e) {
            console.error('JSON Parse Error:', e.message);
            console.error('Raw Python output:', outputData);
            res.status(500).json({ error: 'Failed to parse prediction output.', details: outputData });
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});