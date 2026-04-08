<template>
  <div>
    <h1>Issues</h1>
    <table id="issues" class="ui celled compact table">
      <thead>
        <tr>
          <th>Issue</th>
          <th>Solution</th>
          <th colspan="3"></th>
        </tr>
      </thead>
      <tr v-for="(issue, i) in issues" :key="i">
        <td>{{ issue.IssueCode }}</td>
        <td>{{ issue.Solution }}</td>
        <td width="75" class="center aligned">
          <!-- show here will call router.js so path will be words/id -->
          <router-link :to="{name: 'show',params: {id: issue._id} }">Show</router-link>
        </td>
        <td width="75" class="center aligned">
          <router-link :to="{name: 'edit',params: {id: issue._id} }">Edit</router-link>
        </td>
        <td width="75" class="center aligned" @click.prevent="onDestroy(issue._id)">
          <a :href="`/issues/${issue._id}`" >Destroy</a></td>
      </tr>
    </table>
  </div>
</template>

<script>
import { api } from '../helpers/helper';

export default {
  name: 'issues',
  data() {
    return {
      issues: []
    };
  },
  methods:{
    async onDestroy(id){
      const sure=window.confirm('Are you sure?');
      if(!sure) return;
      await api.deleteIssue(id);
      this.flash('Issue deleted sucessfully!','success');
      const newIssues=this.issues.filter(issue => issue._id !==id);
      this.issues=newIssues;
    }
  },
  async mounted() {
    this.issues = await api.getIssues();
    //call getWords from helper.js
  }
};
</script>