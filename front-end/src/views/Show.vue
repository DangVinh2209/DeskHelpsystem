<template>
  <div class="show-page">
    <h1 class="title">Issue Details</h1>

    <div class="detail-card">
      
      <!-- Issue Code -->
      <div class="detail-item">
        <span class="label">Issue Code</span>
        <span class="value">{{ issue.IssueCode }}</span>
      </div>

      <!-- Image -->
      <div v-if="issue.ImageURL" class="image-container">
        <img :src="issue.ImageURL" class="issue-image" />
      </div>

      <!-- Solution -->
      <div class="detail-item">
        <span class="label">Solution</span>
        <span class="value">{{ issue.Solution }}</span>
      </div>

      <div class="detail-item">
        <span class="label">Field</span>
        <span class="value">{{ issue.Field }}</span>
      </div>

    </div>

    <!-- Actions -->
    <div class="actions">
      <router-link 
        :to="{ name: 'edit', params: { id: this.$route.params.id }}"
        class="btn primary"
      >
        Edit Issue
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
.show-page {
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
.detail-card {
  padding: 25px;
  border-radius: 20px;
  background: rgba(255,255,255,0.85);
  backdrop-filter: blur(20px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* ITEM */
.detail-item {
  display: flex;
  flex-direction: column;
}

.label {
  font-size: 13px;
  color: #6e6e73;
  margin-bottom: 5px;
}

.value {
  font-size: 16px;
  font-weight: 500;
  color: #1d1d1f;
}

/* ACTION */
.actions {
  margin-top: 25px;
}

.btn {
  display: inline-block;
  padding: 10px 18px;
  border-radius: 12px;
  text-decoration: none;
  font-size: 14px;
  transition: 0.2s;
}

.btn.primary {
  background: #0071e3;
  color: white;
}

.btn.primary:hover {
  background: #005bb5;
}
.image-container {
  width: 100%;
  margin-bottom: 10px;
}

.issue-image {
  width: 100%;
  max-height: 250px;
  object-fit: cover;
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(0,0,0,0.1);
}
</style>