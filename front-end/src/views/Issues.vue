<template>
  <div class="issues-page">
    <h1 class="title">Issues</h1>

    <div class="issues-list">
      <div class="issue-card" v-for="(issue, i) in issues" :key="i">
        
        <!-- Left content -->
        <div class="issue-content">
          <div class="issue-code">{{ issue.IssueCode }}</div>
          <div class="issue-solution">{{ issue.Solution }}</div>
          <div class="issue-field">{{ issue.Field }}</div>
        </div>

        <!-- Right actions -->
        <div class="issue-actions">
          <router-link 
            :to="{name: 'show', params: {id: issue._id}}" 
            class="action-btn"
          >
            Show
          </router-link>

          <router-link 
            :to="{name: 'edit', params: {id: issue._id}}" 
            class="action-btn"
          >
            Edit
          </router-link>

          <button 
            class="action-btn danger"
            @click="onDestroy(issue._id)"
          >
            Delete
          </button>
        </div>

      </div>
    </div>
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

<style>
.issues-page {
  max-width: 800px;
  margin: 0 auto;
}

.title {
  font-size: 28px;
  margin-bottom: 20px;
  color: #1d1d1f;
}

/* LIST */
.issues-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

/* CARD */
.issue-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 20px;
  border-radius: 20px;
  background: rgba(255,255,255,0.85);
  backdrop-filter: blur(20px);
  box-shadow: 0 5px 20px rgba(0,0,0,0.08);
  transition: all 0.2s ease;
}

.issue-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.12);
}

/* TEXT */
.issue-code {
  font-weight: 600;
  font-size: 16px;
  color: #1d1d1f;
}

.issue-solution {
  font-size: 13px;
  color: #6e6e73;
  margin-top: 4px;
}

/* ACTIONS */
.issue-actions {
  display: flex;
  gap: 10px;
}

.action-btn {
  padding: 6px 12px;
  border-radius: 10px;
  text-decoration: none;
  font-size: 13px;
  color: #0071e3;
  background: rgba(0,113,227,0.1);
  border: none;
  cursor: pointer;
  transition: 0.2s;
}

.action-btn:hover {
  background: rgba(0,113,227,0.2);
}

.action-btn.danger {
  color: #ff3b30;
  background: rgba(255,59,48,0.1);
}

.action-btn.danger:hover {
  background: rgba(255,59,48,0.2);
}
.issue-field {
  padding: 6px 12px;
  border-radius: 999px; /* pill shape */
  font-size: 12px;
  font-weight: 500;
  background: rgba(0, 113, 227, 0.1);
  color: #0071e3;
  backdrop-filter: blur(10px);
  letter-spacing: 0.3px;
  white-space: nowrap;
}
</style>