<template>
  <div id="app">
    <div v-if="$route.path !== '/user' && $route.path !== '/login'" class="ui inverted segment navbar">
      <div class="ui center aligned container">
        <div class="ui large secondary inverted pointing menu compact">
          <router-link to="/issues" exact class="item">
            <i class="comment outline icon"></i>Issues
          </router-link>
            
          <router-link to="/issues/new" class="item">
            <i class="plus circle icon"></i> New
            <!-- when user click new <router-link> will change router to /issues/new then leads to routers.js and return a rendered component in router-view-->
          </router-link>

          <router-link to="/test" class="item">
            <i class="graduation cap icon"></i> Test
          </router-link>
          <a class="item" @click="showLogoutModal">
            <i class="sign-out alternate icon"></i> Logout
          </a>
        </div>
      </div>
    </div>




    <div class="ui basic modal" id="logoutModal">
      <div class="ui icon header">
        <i class="sign-out alternate icon"></i>
        Logout Confirmation
      </div>

      <div class="content">
        <p>Are you sure you want to logout?</p>
      </div>

      <div class="actions">
        <div class="ui red basic cancel inverted button">
          <i class="remove icon"></i>
          Cancel
        </div>

        <div class="ui green ok inverted button" @click="confirmLogout">
          <i class="checkmark icon"></i>
          Yes, Logout
        </div>
      </div>
    </div>

    

    <div class="ui text container">
      <flash-message class="myflash"></flash-message>
      <div class="ui one column grid">
        <div class="column">
          <router-view/>
        </div>
      </div>
    </div>
  </div>
</template>

<script>

export default {
  name: 'app',
  methods: {
    showLogoutModal() {
      window.$('#logoutModal').modal('show'); // 👈 IMPORTANT
    },
    confirmLogout() {
      localStorage.removeItem('token');
      this.$router.push('/login');
    }
  }
}
</script>

<style>

#app > div.navbar {
  margin-bottom: 1.5em;
}

.myFlash {
  width: 250px;
  margin: 10px;
  position: absolute;
  top: 50;
  right: 0;
}

input {
  width: 300px;
}

div.label {
  width: 120px;
}

div.input {
  margin-bottom: 10px;
}

button.ui.button {
  margin-top: 15px;
  display: block;
}
</style>
