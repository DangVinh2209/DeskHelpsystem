<template>
  <div class="profile-page">

    <div class="profile-card" v-if="user">

      <!-- Avatar -->
      <div class="avatar-container">
        <img src="../assets/man.png" alt="avatar" class="avatar" />
      </div>

      <h1>My Profile</h1>

      <div class="profile-item">
        <label>Username</label>
        <p>{{ user.UserName }}</p>
      </div>

      <div class="profile-item">
        <label>Email</label>
        <p>{{ user.Email }}</p>
      </div>

      <div class="profile-item">
        <label>Role</label>
        <p>{{ user.Role }}</p>
      </div>

    </div>

    <p v-else class="loading">Loading profile...</p>
  </div>
</template>

<script>
import { api } from "../helpers/helper";

export default {
  data() {
    return {
      user: null
    };
  },

  async mounted() {
    try {
      // get email from localStorage (you already use this)
      const email = localStorage.getItem("email");

      this.user = await api.getUser(email);

    } catch (err) {
      console.error(err);
    }
  }
};
</script>



<style scoped>
/* Page background */
.profile-page {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;

  background: #f5f5f7; /* Apple-like light grey */
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

/* Card */
.profile-card {
  background: #ffffff;

  width: 360px;
  padding: 35px 30px;

  border-radius: 18px;
  text-align: center;

  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
}

/* Avatar */
.avatar-container {
  margin-bottom: 15px;
}

.avatar {
  width: 85px;
  height: 85px;
  border-radius: 50%;

  object-fit: cover;

  border: 1px solid #e5e5e5;
}

/* Title */
.profile-card h1 {
  font-size: 22px;
  margin-bottom: 25px;
  color: #1d1d1f;
}

/* Profile item */
.profile-item {
  text-align: left;
  margin: 10px 0;
}

.profile-item label {
  font-size: 12px;
  color: #8e8e93;
  display: block;
  margin-bottom: 4px;
}

.profile-item p {
  font-size: 16px;
  color: #1d1d1f;
  font-weight: 500;
}

/* Divider */
.divider {
  height: 1px;
  background: #e5e5e5;
  margin: 12px 0;
}

/* Loading */
.loading {
  color: #8e8e93;
  font-size: 16px;
}
</style>