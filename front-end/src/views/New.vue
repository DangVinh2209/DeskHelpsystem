<template>
  <div>
    <h1>New Issue</h1>
    <issue-form @createOrUpdate="createOrUpdate"></issue-form>
  </div>
</template>

<script>
import IssueForm from '../components/IssueForm.vue';
import { api } from '../helpers/helper';

export default {
  name: 'new-issue',
  components: {
    'issue-form': IssueForm
  },
  methods: {
    createOrUpdate: async function(issue) {
      const res = await api.createIssue(issue);
      this.flash('Issue created', 'success');
      this.$router.push(`/issues/${res._id}`);
    }
  }
};
</script>