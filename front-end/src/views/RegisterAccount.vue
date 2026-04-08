<template>
  <div class="page">
    <!-- overlay for readability -->
    <div class="overlay"></div>

    <div class="card">
      <h1>Register</h1>

      <form @submit.prevent="handleRegister">
        <input type="text" v-model="user.UserName"  placeholder="Username" required />
        <input type="email" v-model="user.Email"   placeholder="Email" required />
        <input type="password" v-model="user.Password" placeholder="Password" required />
        <input type="password" v-model="confirmPassword" placeholder="Confirm Password" required />

        <button type="submit">Sign Up</button>
      </form>

      <p class="extra">
        Already have an account? <span>Login</span>
      </p>
    </div>
  </div>
</template>

<script>
import { api } from '../helpers/helper';

export default {
  data() {
    return {
      user: {
        UserName: "",
        Email: "",
        Password: "",
        Role: "user"
    // UserName, Email, Password, Role field should match UserInfoModel.js (UserName not username)
    },
      confirmPassword: ""
    };
  },
  methods: {
    async handleRegister() {
      // 🔒 check password match
      if (this.user.Password !== this.confirmPassword) {
        alert("Passwords do not match");
        return;
      }

      try {
        const res = await api.createUser(this.user);

        console.log(res);
        alert("Register successful!");

        // optional: redirect to login
        this.$router.push("/login");

      } catch (err) {
        console.error(err);
        alert("Error registering user");
      }
    }
  }
};
</script>

<style scoped>
.page {
  position: fixed;
  top: 0;        /* ✅ add this */
  left: 0;       /* ✅ add this */

  width: 100vw;
  height: 100vh;

  /* background: url('@/assets/it_help_desk.png') no-repeat center center;
  background-size: cover; */


  display: flex;
  justify-content: center;
  align-items: center;
}

/* dark blur overlay */
.overlay {
  position: absolute;
  top: 0;
  left: 0;

  width: 100%;
  height: 100%;

  backdrop-filter: blur(6px);
  background: rgba(0, 0, 0, 0.4);
}

/* form card */
.card {
  position: relative;
  z-index: 2;

  width: 320px;
  padding: 30px;
  border-radius: 12px;

  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 10px 30px rgba(0,0,0,0.4);

  text-align: center;
}

h1 {
  margin-bottom: 20px;
}

/* inputs */
input {
  width: 100%;
  padding: 10px;
  margin-bottom: 15px;

  border: none;
  border-radius: 6px;
  background: #f1f1f1;
  outline: none;
}

input:focus {
  background: #e6f0ff;
}

/* button */
button {
  width: 100%;
  padding: 10px;

  border: none;
  border-radius: 6px;
  background: #333;
  color: white;
  cursor: pointer;

  transition: 0.3s;
}

button:hover {
  background: #000;
}

/* footer text */
.extra {
  margin-top: 15px;
  font-size: 13px;
}

.extra span {
  color: #007bff;
  cursor: pointer;
}
body {
  margin: 8px;
}
</style>