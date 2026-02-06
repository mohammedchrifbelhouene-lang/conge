<template>
  <div class="dashboard-container">
    <h1>Tableau de bord Administrateur</h1>
    <div v-if="message" :class="['alert', messageClass]">{{ message }}</div>

    <button @click="redirigerAjouterEmploye" class="add-button">Ajouter un employé</button>

    <h2>Liste des employés</h2>
    <ul class="employe-list">
      <li v-for="employe in employes" :key="employe._id" class="employe-item">
        <div class="employe-info">
          <strong>{{ employe.nom }} {{ employe.prenom }}</strong> ({{ employe.email }})
          <p>Solde de congé : {{ employe.soldeConge }} jours</p>
        </div>
        <div class="employe-actions">
          <button @click="redirigerModifierEmploye(employe._id)" class="edit-button">Modifier</button>
          <button @click="supprimerEmploye(employe._id)" class="delete-button">Supprimer</button>
        </div>
      </li>
    </ul>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      employes: [],
      message: '',
      messageClass: ''
    };
  },
  async created() {
    await this.chargerEmployes();
  },
  methods: {
    async chargerEmployes() {
      try {
        const response = await axios.get('http://localhost:5000/employes');
        this.employes = response.data;
      } catch (error) {
        console.error('Erreur chargement employés:', error);
        this.message = "Erreur lors du chargement des employés";
        this.messageClass = 'alert-danger';
      }
    },
    async supprimerEmploye(id) {
      if (confirm('Êtes-vous sûr de vouloir supprimer cet employé ?')) {
        try {
          await axios.delete(`http://localhost:5000/employes/${id}`);
          this.employes = this.employes.filter(e => e._id !== id);
          this.message = 'Employé supprimé avec succès';
          this.messageClass = 'alert-success';
        } catch (error) {
          console.error('Erreur suppression:', error);
          this.message = error.response?.data?.message || 
                         "Erreur lors de la suppression";
          this.messageClass = 'alert-danger';
        }
      }
    },
    redirigerAjouterEmploye() {
      this.$router.push('/ajouter-employe');
    },
    redirigerModifierEmploye(id) {
      if (id) {
        this.$router.push(`/modifier-employe/${id}`);
      }
    }
  }
};
</script>

<style scoped>
.dashboard-container {
  padding: 2rem;
  max-width: 1200px;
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

.add-button {
  background: #ffcc00;
  color: #000000;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 5px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.3s ease;
  margin-bottom: 2rem;
}

.add-button:hover {
  background: #e6b800;
}

.employe-list {
  list-style: none;
  padding: 0;
}

.employe-item {
  background: #333333;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 2px 5px rgba(255, 204, 0, 0.1);
  margin-bottom: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.employe-info {
  flex: 1;
  color: #ffffff;
}

.employe-info p {
  margin: 0.5rem 0;
  color: #cccccc;
}

.employe-actions {
  display: flex;
  gap: 0.5rem;
}

.delete-button {
  background: #dc3545;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.3s ease;
}

.delete-button:hover {
  background: #c82333;
}

.edit-button {
  background: #17a2b8;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.3s ease;
}

.edit-button:hover {
  background: #138496;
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


































