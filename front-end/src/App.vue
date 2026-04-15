<template>
  <div id="app">

    <!-- Navbar -->
    <div v-if="$route.path !== '/user' && $route.path !== '/login'" class="navbar">
      <div class="nav-container">
        <router-link to="/issues" class="nav-item">Issues</router-link>
        <router-link v-if="role == 'admin'" to="/issues/new" class="nav-item">New</router-link>
        <router-link to="/test-home" class="nav-item">Test</router-link>
        <button class="nav-item logout" @click="showModal = true">Logout</button>
        <router-link to="/profile" class="nav-item">{{ username }}</router-link>
    </div>
  </div>

    <!-- Modal (Teleported to body) -->
    <teleport to="body">
      <div v-if="showModal" class="modal-overlay" @click.self="showModal = false">
        <div class="modal-card">
          <h2>Logout</h2>
          <p>Are you sure you want to logout?</p>

          <div class="modal-actions">
            <button class="btn secondary" @click="showModal = false">Cancel</button>
            <button class="btn primary" @click="confirmLogout">Logout</button>
          </div>
        </div>
      </div>
    </teleport>

    <!-- Main Content -->
    <!-- <div class="main-container">
      <flash-message class="myflash"></flash-message>

      <div class="content-card">
        <router-view/>
      </div>
    </div> -->
    <!-- If login page → render FULLSCREEN -->
    <div v-if="$route.path === '/login' || $route.path === '/user'">
      <router-view/>
    </div>

    <!-- Other pages keep layout -->
    <div v-else class="main-container">
      <flash-message class="myflash"></flash-message>

      <div class="content-card">
        <router-view/>
      </div>
    </div>

  </div>
</template>

<script>
export default {
  name: 'app',
  data() {
    return {
      showModal: false,
      role: localStorage.getItem('role'),
      username: localStorage.getItem('username') 
    }
  },
  methods: {
    confirmLogout() {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
      localStorage.removeItem('username');
      this.role = '';
      this.username = '';
      this.showModal = false;
      this.$router.push('/login');
    }
  },
  watch: {
    $route() {
      this.role = localStorage.getItem('role') || '';
      this.username = localStorage.getItem('username') || '';
    }
  }
}
</script>

<style>
* {
  box-sizing: border-box;
  font-family: -apple-system, BlinkMacSystemFont, "San Francisco", Arial;
}

body {
  margin: 0;
  background: linear-gradient(135deg, #f5f5f7, #e5e5ea);
}

/* NAVBAR */
.navbar {
  display: flex;
  justify-content: center;
  padding: 15px;
}

.nav-container {
  display: flex;
  gap: 20px;
  padding: 10px 20px;
  border-radius: 20px;
  background: rgba(255,255,255,0.7);
  backdrop-filter: blur(20px);
  box-shadow: 0 5px 20px rgba(0,0,0,0.1);
}

.nav-item {
  text-decoration: none;
  color: #1d1d1f;
  font-size: 14px;
  padding: 8px 14px;
  border-radius: 12px;
  transition: 0.2s;
  cursor: pointer;
}

.nav-item:hover {
  background: rgba(0,0,0,0.05);
}

.logout {
  border: none;
  background: none;
}

/* MAIN CONTENT */
.main-container {
  display: flex;
  justify-content: center;
  padding: 30px;
}

.content-card {
  width: 800px;
  padding: 30px;
  border-radius: 25px;
  background: rgba(255,255,255,0.8);
  backdrop-filter: blur(20px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

/* MODAL */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;

  display: flex;
  justify-content: center;
  align-items: center;

  background: rgba(0,0,0,0.35);
  z-index: 9999;

  animation: fadeIn 0.2s ease;
}

.modal-card {
  width: 320px;
  padding: 25px;
  border-radius: 20px;
  background: white;
  text-align: center;
  box-shadow: 0 10px 40px rgba(0,0,0,0.2);

  animation: scaleIn 0.2s ease;
}

.modal-card h2 {
  margin-bottom: 10px;
}

.modal-card p {
  color: #6e6e73;
  margin-bottom: 20px;
}

/* BUTTONS */
.btn {
  padding: 10px 16px;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  font-size: 14px;
}

.btn.primary {
  background: #0071e3;
  color: white;
}

.btn.primary:hover {
  background: #005bb5;
}

.btn.secondary {
  background: #f0f0f0;
}

.modal-actions {
  display: flex;
  justify-content: space-between;
}

/* FLASH */
.myflash {
  position: absolute;
  top: 20px;
  right: 20px;
}

/* ANIMATIONS */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes scaleIn {
  from {
    transform: scale(0.95);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
</style>