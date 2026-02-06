<template>
  <div class="login-container">
    <div class="login-box">
      <h1>Connexion</h1>
      <form @submit.prevent="login" class="login-form">
        <div class="form-group">
          <label for="email">Email :</label>
          <input v-model="email" type="email" id="email" placeholder="Entrez votre email" required>
        </div>
        <div class="form-group">
          <label for="password">Mot de passe :</label>
          <input v-model="password" type="password" id="password" placeholder="Entrez votre mot de passe" required>
        </div>
        <button type="submit" class="login-button">Se connecter</button>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoginPage',
  data() {
    return {
      email: '',
      password: ''
    };
  },
  methods: {
    login() {
      this.$store.dispatch('login', {
        email: this.email,
        password: this.password,
        router: this.$router
      });
    }
  }
};
</script>

<style scoped>

.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(135deg, #000000, #333333);
}

.login-box {
  background: #1a1a1a;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 4px 15px rgba(255, 204, 0, 0.3);
  width: 100%;
  max-width: 400px;
  text-align: center;
}

.login-box h1 {
  margin-bottom: 1.5rem;
  color: #ffcc00;
  font-size: 2rem;
}

.login-form .form-group {
  margin-bottom: 1rem;
  text-align: left;
}

.login-form label {
  display: block;
  margin-bottom: 0.5rem;
  color: #ffcc00;
}

.login-form input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ffcc00;
  border-radius: 5px;
  font-size: 1rem;
  background: #333333;
  color: #ffffff;
}

.login-form input::placeholder {
  color: #999999;
}

.login-button {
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

.login-button:hover {
  background: #e6b800;
}
</style>