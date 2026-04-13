<template>
  <div class="page">

    <div class="login-card">
      <h1>Sign in</h1>

      <form @submit.prevent="handleLogin">

        <!-- Email -->
        <div class="form-group">
          <label>Email</label>
          <input
            type="email"
            v-model="Email"
            placeholder="Enter your email"
            required
          />
        </div>

        <!-- Password -->
        <div class="form-group">
          <label>Password</label>
          <input
            type="password"
            v-model="Password"
            placeholder="Enter your password"
            required
          />
        </div>

        <!-- Button -->
        <button type="submit" class="btn primary">
          Continue
        </button>

      </form>

      <p class="extra">
        Don’t have an account?
        <span @click="$router.push('/user')">Sign up</span>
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

        if (res && res.user) {
          localStorage.setItem("token", res.token);
          localStorage.setItem("role", res.user.Role);
          localStorage.setItem("username", res.user.UserName);
          localStorage.setItem("email", res.user.Email);
          this.$router.push("/issues");
          this.$forceUpdate();
        } else {
          alert("Login failed");
        }
      } catch (err) {
        console.error(err);
        alert("Error logging in");
      }
    }
  }
};
</script>

<style scoped>
/* PAGE BACKGROUND */
.page {
  height: 100vh;
  width: 100vw;

  display: flex;
  justify-content: center;
  align-items: center;

  background: url('../assets/it_help_desk.png') no-repeat center center;
  background-size: cover; /* ✅ FULL SCREEN */
}

/* DARK OVERLAY (for readability) */
.page::before {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
}

/* LOGIN CARD */
.login-card {
  position: relative;
  z-index: 1;

  width: 350px;
  padding: 40px;
  border-radius: 25px;

  background: rgba(255,255,255,0.75);
  backdrop-filter: blur(25px);

  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  text-align: center;
}

.login-card h1 {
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

/* FOCUS EFFECT */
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