<template>
  <div class="page">

    <!-- Background overlay -->
    <div class="overlay"></div>

    <!-- Card -->
    <div class="signup-card">
      <h1>Create Account</h1>

      <form @submit.prevent="handleRegister">

        <!-- Username -->
        <div class="form-group">
          <label>Username</label>
          <input 
            type="text" 
            v-model="user.UserName"  
            placeholder="Enter username" 
            required 
          />
        </div>

        <!-- Email -->
        <div class="form-group">
          <label>Email</label>
          <input 
            type="email" 
            v-model="user.Email"   
            placeholder="Enter email" 
            required 
          />
        </div>

        <!-- Password -->
        <div class="form-group">
          <label>Password</label>
          <input 
            type="password" 
            v-model="user.Password" 
            placeholder="Enter password" 
            required 
          />
        </div>

        <!-- Confirm -->
        <div class="form-group">
          <label>Confirm Password</label>
          <input 
            type="password" 
            v-model="confirmPassword" 
            placeholder="Confirm password" 
            required 
          />
        </div>

        <!-- Button -->
        <button type="submit" class="btn primary">
          Sign Up
        </button>

      </form>

      <p class="extra">
        Already have an account?
        <span @click="$router.push('/login')">Sign in</span>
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
      },
      confirmPassword: ""
    };
  },
  methods: {
    async handleRegister() {
      if (this.user.Password !== this.confirmPassword) {
        alert("Passwords do not match");
        return;
      }

      try {
        const res = await api.createUser(this.user);

        alert("Register successful!");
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
/* PAGE (FULLSCREEN BACKGROUND) */
.page {
  position: fixed;
  top: 0;
  left: 0;

  width: 100vw;
  height: 100vh;

  display: flex;
  justify-content: center;
  align-items: center;

  background: url('../assets/it_help_desk.png') no-repeat center center;
  background-size: cover;
}

/* OVERLAY */
.overlay {
  position: absolute;
  inset: 0;

  background: rgba(0, 0, 0, 0.3); /* same as login */
  /* ❌ REMOVE THIS */
  /* backdrop-filter: blur(6px); */
}

/* CARD */
.signup-card {
  position: relative;
  z-index: 1;

  width: 360px;
  padding: 40px;
  border-radius: 25px;

  background: rgba(255,255,255,0.8);
  backdrop-filter: blur(25px);

  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
  text-align: center;
}

.signup-card h1 {
  font-size: 24px;
  margin-bottom: 25px;
  color: #1d1d1f;
}

/* FORM */
.form-group {
  text-align: left;
  margin-bottom: 18px;
}

.form-group label {
  font-size: 13px;
  color: #6e6e73;
  margin-bottom: 6px;
  display: block;
}

.form-group input {
  width: 100%;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid #d2d2d7;
  font-size: 14px;
  transition: 0.2s;
}

/* FOCUS */
.form-group input:focus {
  outline: none;
  border-color: #0071e3;
  box-shadow: 0 0 0 3px rgba(0,113,227,0.25);
}

/* BUTTON */
.btn {
  width: 100%;
  padding: 12px;
  border-radius: 12px;
  border: none;
  font-size: 15px;
  cursor: pointer;
  transition: 0.2s;
}

.btn.primary {
  background: #0071e3;
  color: white;
}

.btn.primary:hover {
  background: #005bb5;
}

/* FOOTER */
.extra {
  margin-top: 15px;
  font-size: 13px;
  color: #000000;
}

.extra span {
  color: #4da3ff;
  cursor: pointer;
}

.extra span:hover {
  text-decoration: underline;
}
</style>