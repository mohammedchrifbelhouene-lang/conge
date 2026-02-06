const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 5000;


app.use(cors());
app.use(bodyParser.json());

// Connexion à MongoDB
mongoose.connect('mongodb://localhost:27017/demande_conge_db')
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Failed to connect to MongoDB', err));

// Modèles
const Employe = mongoose.model('Employe', new mongoose.Schema({
    nom: String,
    prenom: String,
    email: String,
    password: String,
    soldeConge: Number
}));

const Admin = mongoose.model('Admin', new mongoose.Schema({
    nom: String,
    prenom: String,
    email: String,
    password: String
}));

const DemandeConge = mongoose.model('DemandeConge', new mongoose.Schema({
    employeId: mongoose.Schema.Types.ObjectId,
    typeConge: String,
    dateDebut: Date,
    dateFin: Date,
    description: String,
    statut: { type: String, default: 'En attente' }
}));

// Créer un admin par défaut
async function createDefaultAdmin() {
    const adminExists = await Admin.findOne({ email: 'admin@example.com' });
    if (!adminExists) {
        const admin = new Admin({
            nom: 'Admin',
            prenom: 'System',
            email: 'admin@example.com',
            password: 'admin123'
        });
        await admin.save();
        console.log('Admin par défaut créé');
    }
}
createDefaultAdmin();

// Routes
app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const employe = await Employe.findOne({ email, password });
        const admin = await Admin.findOne({ email, password });

        if (employe) {
            res.json({ role: 'employe', user: employe });
        } else if (admin) {
            res.json({ role: 'admin', user: admin });
        } else {
            res.status(401).json({ message: 'Identifiants invalides' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur' });
    }
});

// Routes pour les employés
app.get('/employes', async (req, res) => {
    try {
        const employes = await Employe.find();
        res.json(employes);
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur' });
    }
});

app.get('/employes/:id', async (req, res) => {
    try {
        const employe = await Employe.findById(req.params.id);
        if (!employe) {
            return res.status(404).json({ message: 'Employé non trouvé' });
        }
        res.json(employe);
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur' });
    }
});

app.post('/employes', async (req, res) => {
    try {
        const employe = new Employe(req.body);
        await employe.save();
        res.status(201).json(employe);
    } catch (error) {
        res.status(400).json({ message: 'Erreur lors de la création' });
    }
});

app.put('/employes/:id', async (req, res) => {
    try {
        const employe = await Employe.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!employe) {
            return res.status(404).json({ message: 'Employé non trouvé' });
        }
        res.json(employe);
    } catch (error) {
        res.status(400).json({ message: 'Erreur lors de la modification' });
    }
});

app.delete('/employes/:id', async (req, res) => {
    try {
        const employe = await Employe.findByIdAndDelete(req.params.id);
        if (!employe) {
            return res.status(404).json({ message: 'Employé non trouvé' });
        }
        res.json({ message: 'Employé supprimé avec succès' });
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur' });
    }
});

// Routes pour les demandes de congé
app.post('/demandes', async (req, res) => {
    const { employeId, typeConge, dateDebut, dateFin, description } = req.body;
  
    try {
        // Calculer la durée du congé
        const duree = (new Date(dateFin) - new Date(dateDebut)) / (1000 * 60 * 60 * 24);
    
        // Vérifier si le solde est suffisant
        const employe = await Employe.findById(employeId);
        if (employe.soldeConge < duree) {
            return res.status(400).json({ message: 'Solde de congé insuffisant' });
        }
    
        // Créer la demande de congé
        const demande = new DemandeConge({ 
            employeId, 
            typeConge, 
            dateDebut, 
            dateFin, 
            description 
        });
        await demande.save();
    
        // Mettre à jour le solde de congé
        employe.soldeConge -= duree;
        await employe.save();
    
        res.json({ soldeConge: employe.soldeConge });
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});