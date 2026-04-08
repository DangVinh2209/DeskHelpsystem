```vue
<template>
  <div class="page">
    <div class="card">
      <h1>Login</h1>

      <form @submit.prevent="handleLogin">
        <input
          type="email"
          v-model="Email"
          placeholder="Email"
          required
        />

        <input
          type="password"
          v-model="Password"
          placeholder="Password"
          required
        />

        <button type="submit">Login</button>
      </form>

      <p class="extra">
        Don't have an account?
        <span @click="$router.push('/user')">Register</span>
      </p>
    </div>
  </div>
</template>

<script>
import { api } from "../helpers/helper";

export default {
  data() {
    return {
      Email: "",
      Password: ""
    };
  },
  methods: {
    async handleLogin() {
      try {
        const res = await api.loginUser({
          Email: this.Email,
          Password: this.Password
        });

        console.log(res);
        if (res && res.user) {
            localStorage.setItem('token', res.token);
            this.$router.push('/issues');
            // this.$router.push("/issues");
        // localStorage.setItem('token', res.data.token);
        } else {
        alert("Login failedsssss");
        }

      } catch (err) {
        console.error(err);
        alert(err);
      }
    }
  }
};
</script>

<style scoped>
.page {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f5f5f5;
}

.card {
  background: white;
  padding: 30px;
  border-radius: 10px;
  width: 300px;
}

input {
  width: 100%;
  margin: 10px 0;
  padding: 10px;
}

button {
  width: 100%;
  padding: 10px;
  background: black;
  color: white;
  border: none;
}
</style>
```
