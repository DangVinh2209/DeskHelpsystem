<template>
  <div class="issues-page">
    <h1 class="title">Issues</h1>
    <div class="select-wrapper">
      <select v-model="selectedField" class="apple-select">
        <option value="">All Fields</option>
        <option value="IT Support">IT Support</option>
        <option value="Network">Network</option>
        <option value="Hardware">Hardware</option>
        <option value="Software">Software</option>
        <option value="Account Access">Account Access</option>
        <option value="Security">Security</option>
        <option value="Email">Email</option>
        <option value="Database">Database</option>
        <option value="Other">Other</option>
      </select>
    </div>
    <div class="issues-list">
      <div class="issue-card" v-for="(issue, i) in filteredIssues" :key="i">
        
        <!-- Left content -->
        <div class="issue-content">
          <div class="issue-code">{{ issue.IssueCode }}</div>
          <div class="issue-solution">{{ issue.Solution }}</div>
          <div class="issue-field">{{ issue.Field }}</div>
        </div>

        <!-- Right actions -->
        <div class="issue-actions" >
          <router-link 
            :to="{name: 'show', params: {id: issue._id}}" 
            class="action-btn"
          >
            Show
          </router-link>

          <router-link v-if="role == 'admin'"
            :to="{name: 'edit', params: {id: issue._id}}" 
            class="action-btn"
          >
            Edit
          </router-link>

          <button v-if="role == 'admin'"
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
      issues: [],
      role: localStorage.getItem('role'),
      selectedField:''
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
    //call getIssues from helper.js
  },
  computed: {
    //in computed, filteredIssues is treated as property ex filteredIssues:[]
    filteredIssues() {
      if (!this.selectedField) return this.issues;

      return this.issues.filter(issue =>
        issue.Field === this.selectedField
      );
    }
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
/* WRAPPER for custom arrow */
.select-wrapper {
  position: relative;
  width: 220px;
  margin-bottom: 20px;
}

/* SELECT STYLE */
.apple-select {
  width: 100%;
  padding: 10px 40px 10px 14px;
  border-radius: 14px;

  border: 1px solid rgba(0, 0, 0, 0.1);
  background: rgba(255, 255, 255, 0.7);

  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);

  font-size: 14px;
  color: #1d1d1f;

  appearance: none; /* remove default arrow */
  outline: none;

  transition: all 0.2s ease;
}

/* HOVER */
.apple-select:hover {
  background: rgba(255, 255, 255, 0.9);
}

/* FOCUS (very Apple-like glow) */
.apple-select:focus {
  border-color: rgba(0, 113, 227, 0.5);
  box-shadow: 0 0 0 3px rgba(0, 113, 227, 0.15);
}

/* CUSTOM ARROW */
.select-wrapper::after {
  content: "▾";
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 14px;
  color: #6e6e73;
  pointer-events: none;
}
</style>