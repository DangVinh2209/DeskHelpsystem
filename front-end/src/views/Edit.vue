<template>
  <div>
    <h1>Edit Issue</h1>
    <issue-form @createOrUpdate="createOrUpdate" :issue="this.issue"></issue-form>
    <!-- bind support prop in IssueForm.vue data of issue here -->
  </div>
</template>

<script>
import IssueForm from '../components/IssueForm.vue';
import { api } from '../helpers/helper';

export default {
  name: 'edit',
  components: {
    'issue-form': IssueForm
  },
  data: function() {
    return {
      issue: {}
    };
  },
  async mounted() {
    this.issue = await api.getIssue(this.$route.params.id);
  },
  methods:{
    createOrUpdate: async function(issue){
      console.log(issue);
      await api.updateIssue(issue);
      this.flash("issue updated sucessfully","success");
      this.$router.push(`/issues/${issue._id}`);
    }
  }
};
</script>