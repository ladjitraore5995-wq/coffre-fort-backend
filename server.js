
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require("@google/generative-ai");
const admin = require('firebase-admin');

// 1. Initialisation de Firebase
const serviceAccount = require('./serviceAccountKey.json');
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

// 2. Initialisation de Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const app = express();
app.use(cors());
app.use(express.json());

// 3. Route de test
app.get('/', (req, res) => {
  res.send("Le serveur du coffre-fort est operationnel !");
});

// 4. Démarrage
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur allume sur le port ${PORT}`);
});
