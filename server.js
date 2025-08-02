// server.js const express = require('express'); const mongoose = require('mongoose'); const cors = require('cors'); const multer = require('multer'); const path = require('path');

const app = express(); const PORT = process.env.PORT || 3000;

// Middleware app.use(cors()); app.use(express.json()); app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB connection mongoose.connect('mongodb+srv://mahataamit54:bJxkKqhGlAgQ04dD@cluster0.blxc3pl.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', { useNewUrlParser: true, useUnifiedTopology: true }).then(() => { console.log('✅ Connected to MongoDB'); }).catch(err => { console.error('❌ MongoDB connection error:', err); });

// Schema and Model const ApkSchema = new mongoose.Schema({ name: String, logo: String, downloadLink: String, uploadedAt: { type: Date, default: Date.now } }); const Apk = mongoose.model('Apk', ApkSchema);

// Multer config const storage = multer.diskStorage({ destination: (req, file, cb) => cb(null, 'uploads/'), filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)) }); const upload = multer({ storage });

// Routes app.post('/upload', upload.single('logo'), async (req, res) => { const { name, downloadLink } = req.body; const logoPath = req.file ? /uploads/${req.file.filename} : '';

const apk = new Apk({ name, logo: logoPath, downloadLink }); await apk.save(); res.json({ success: true, apk }); });

app.get('/apps', async (req, res) => { const apps = await Apk.find().sort({ uploadedAt: -1 }); res.json(apps); });

// Start server app.listen(PORT, () => { console.log(🚀 Server running on http://localhost:${PORT}); });

