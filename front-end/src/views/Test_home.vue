<template>
  <div>
    <p v-for="score in scores" >
      {{ score.Email }}: {{ score.Score }}
    </p>
    <router-link to="/test" class="nav-item">Take Test</router-link>
  </div>
</template>
<script>
import { api } from "../helpers/helper";
export default {    
    data(){
        return{
            Allscores:[],
            Email: localStorage.getItem('email')
        }
    },
    async mounted() {
        this.Allscores = await api.getScores();
    },
    computed: {
        scores() {
            return this.Allscores.filter(score => score.Email == this.Email);
        }
    }
};
</script>