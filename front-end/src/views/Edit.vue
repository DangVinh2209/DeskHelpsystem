<template>
  <div class="edit-page">
    <h1 class="title">Edit Issue</h1>

    <div class="edit-card">
      <issue-form 
        @createOrUpdate="createOrUpdate" 
        :issue="this.issue"
      />
    </div>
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

<style scoped>
.edit-page {
  max-width: 700px;
  margin: 0 auto;
}

/* TITLE */
.title {
  font-size: 28px;
  margin-bottom: 20px;
  color: #1d1d1f;
}

/* CARD */
.edit-card {
  padding: 30px;
  border-radius: 25px;
  background: rgba(255,255,255,0.85);
  backdrop-filter: blur(20px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}
</style>