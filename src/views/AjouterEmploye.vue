<template>
  <div class="ajouter-employe-container">
    <h1>Ajouter un employé</h1>
    <div v-if="message" :class="['alert', messageClass]">{{ message }}</div>

    <form @submit.prevent="ajouterEmploye" class="employe-form">
      <div class="form-group">
        <label for="nom">Nom :</label>
        <input v-model="nouvelEmploye.nom" type="text" id="nom" required>
      </div>
      <div class="form-group">
        <label for="prenom">Prénom :</label>
        <input v-model="nouvelEmploye.prenom" type="text" id="prenom" required>
      </div>
      <div class="form-group">
        <label for="email">Email :</label>
        <input v-model="nouvelEmploye.email" type="email" id="email" required>
      </div>
      <div class="form-group">
        <label for="password">Mot de passe :</label>
        <input v-model="nouvelEmploye.password" type="password" id="password" required>
      </div>
      <div class="form-group">
        <label for="soldeConge">Solde de congé :</label>
        <input v-model="nouvelEmploye.soldeConge" type="number" id="soldeConge" required>
      </div>
      <button type="submit" class="submit-button">Ajouter</button>
    </form>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      nouvelEmploye: {
        nom: '',
        prenom: '',
        email: '',
        password: '',
        soldeConge: 0
      },
      message: '',
      messageClass: ''
    };
  },
  methods: {
    async ajouterEmploye() {
      try {
        await axios.post('http://localhost:5000/employes', this.nouvelEmploye);
        this.message = 'Employé ajouté avec succès !';
        this.messageClass = 'alert-success';
        setTimeout(() => this.$router.push('/admin'), 1500);
      } catch (error) {
        this.message = 'Erreur lors de l\'ajout de l\'employé.';
        this.messageClass = 'alert-danger';
        console.error(error);
      }
    }
  }
};
</script>

<style scoped>
.ajouter-employe-container {
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
  background: #1a1a1a;
  color: #ffffff;
  min-height: 100vh;
}

.ajouter-employe-container h1 {
  text-align: center;
  color: #ffcc00;
  margin-bottom: 2rem;
}

.employe-form {
  background: #333333;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(255, 204, 0, 0.1);
}

.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #ffcc00;
}

.form-group input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ffcc00;
  border-radius: 5px;
  font-size: 1rem;
  background: #1a1a1a;
  color: #ffffff;
}

.submit-button {
  width: 100%;
  padding: 0.75rem;
  background: #ffcc00;
  color: #000000;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.3s ease;
}

.submit-button:hover {
  background: #e6b800;
}

.alert {
  padding: 1rem;
  margin-bottom: 1rem;
  border-radius: 5px;
  text-align: center;
}

.alert-success {
  background-color: #d4edda;
  color: #155724;
}

.alert-danger {
  background-color: #f8d7da;
  color: #721c24;
}
</style>