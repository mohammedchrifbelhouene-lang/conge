<template>
  <div class="dashboard-container">
    <h1>Tableau de bord Employé</h1>
    <div v-if="message" :class="['alert', messageClass]">{{ message }}</div>

    <form @submit.prevent="soumettreDemande" class="demande-form">
      <div class="form-group">
        <label for="dateDebut">Date de début :</label>
        <input v-model="dateDebut" type="date" id="dateDebut" :min="dateAujourdhui" required>
      </div>
      <div class="form-group">
        <label for="dateFin">Date de fin :</label>
        <input v-model="dateFin" type="date" id="dateFin" :min="dateDebut || dateAujourdhui" required>
      </div>
      <div class="form-group">
        <label for="raison">Raison :</label>
        <select v-model="raison" id="raison" required>
          <option value="">Sélectionnez une raison</option>
          <option value="Congé annuel">Congé annuel</option>
          <option value="Congé maladie">Congé maladie</option>
          <option value="Congé parental">Congé parental</option>
          <option value="Congé sans solde">Congé sans solde</option>
          <option value="Autre">Autre</option>
        </select>
      </div>
      <div class="form-group">
        <label for="commentaires">Commentaires :</label>
        <textarea v-model="commentaires" id="commentaires" rows="4" placeholder="Ajoutez des commentaires (facultatif)"></textarea>
      </div>
      <button type="submit" class="submit-button">Soumettre la demande</button>
    </form>

    <p class="solde-conge">Solde de congé restant : {{ soldeConge }}</p>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    return {
      dateDebut: '',
      dateFin: '',
      raison: '',
      commentaires: '',
      soldeConge: this.$store.state.user.soldeConge,
      message: '',
      messageClass: '',
      dateAujourdhui: today,
    };
  },
  methods: {
    async soumettreDemande() {
      const employeId = this.$store.state.user._id;
      const demande = {
        employeId,
        dateDebut: this.dateDebut,
        dateFin: this.dateFin,
        raison: this.raison,
        commentaires: this.commentaires
      };

      try {
        const response = await axios.post('http://localhost:5000/demandes', demande);
        this.soldeConge = response.data.soldeConge;
        this.message = 'Demande de congé soumise avec succès !';
        this.messageClass = 'alert-success';

        // Réinitialiser le formulaire
        this.dateDebut = '';
        this.dateFin = '';
        this.raison = '';
        this.commentaires = '';
      } catch (error) {
        this.message = 'Erreur lors de la soumission de la demande.';
        this.messageClass = 'alert-danger';
        console.error(error);
      }
    }
  }
};
</script>

<style scoped>
.dashboard-container {
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
  background: #1a1a1a;
  color: #ffffff;
  min-height: 100vh;
}

.dashboard-container h1 {
  text-align: center;
  color: #ffcc00;
  margin-bottom: 2rem;
}

.demande-form {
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

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ffcc00;
  border-radius: 5px;
  font-size: 1rem;
  background: #1a1a1a;
  color: #ffffff;
}

.form-group textarea {
  resize: vertical;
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

.solde-conge {
  text-align: center;
  margin-top: 1.5rem;
  color: #ffcc00;
  font-size: 1.1rem;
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
