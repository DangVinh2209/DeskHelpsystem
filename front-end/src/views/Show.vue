<template>
    <div>
      <h1>Show Issue</h1>
  
      <div class="ui labeled input fluid">
        <div class="ui label">
          <i ></i> Issue Code
        </div>
        <input type="text" readonly  :value="issue.IssueCode"/>
      </div>
      <div class="ui labeled input fluid">
        <div class="ui label">
          <i ></i> Solution
        </div>
        <input type="text" readonly  :value="issue.Solution"/>
      </div>
      <div class="actions">
        <router-link :to="{ name: 'edit', params: { id: this.$route.params.id }}">
          Edit issue
        </router-link>
      </div>
    </div>
  </template>
  
  <script>
    import { api } from '../helpers/helper';

    export default {
      name: 'show',
      data() {
        return {
          issue: ''
        };
      },
      async mounted() {
        this.issue = await api.getIssue(this.$route.params.id);
        //issue here is used to pass value to html above
      }
    };
  </script>
  
  <style scoped>
  .actions a {
    display: block;
    text-decoration: underline;
    margin: 20px 10px;
  }
  </style>