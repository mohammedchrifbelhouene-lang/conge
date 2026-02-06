import axios from 'axios';
import { createStore } from 'vuex';

export default createStore({
  state: {
    user: null,
    role: null
  },
  mutations: {
    setUser(state, { user, role }) {
      state.user = user;
      state.role = role;
    }
  },
  actions: {
    login({ commit }, { email, password, router }) { // Ajoutez `router` comme paramètre
      axios.post('http://localhost:5000/login', { email, password })
        .then(response => {
          commit('setUser', response.data);
          if (response.data.role === 'admin') {
            router.push('/admin'); // Utilisez `router` passé en paramètre
          } else {
            router.push('/employe');
          }
        })
        .catch(error => {
          console.error(error);
        });
    }
  }
});