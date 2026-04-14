<template>
  <div class="page">

    <!-- Top Button -->
    <router-link to="/test" class="btn">
      Take Test
    </router-link>

    <!-- Stats -->
    <div class="stats" v-if="scores.length">
    <div class="stat">
        <span class="label">Global Mean</span>
        <span class="value">{{ mean.toFixed(1) }}</span>
    </div>
    <div class="stat">
        <span class="label">Global Median</span>
        <span class="value">{{ median.toFixed(1) }}</span>
    </div>
    <div class="stat">
        <span class="label">Global Mode</span>
        <span class="value">{{ mode }}</span>
    </div>
    </div>

    <!-- Chart -->
    <div class="chart-card">
      <canvas id="scoreChart"></canvas>
    </div>

    <!-- History -->
    <div class="history">
      <h2>History</h2>

      <div v-if="scores.length" class="list">
        <div v-for="score in scores" :key="score._id" class="item">
          <span class="date">
            {{ new Date(score.Date).toLocaleString() }}
          </span>
          <span class="score">
            {{ score.Score }}/10
          </span>
        </div>
      </div>

      <p v-else class="empty">No scores yet</p>
    </div>

  </div>
</template>
<script>
import { api } from "../helpers/helper";
import Chart from 'chart.js/auto';
export default {    
    data(){
        return{
            Allscores:[],
            Email: localStorage.getItem('email')
        }
    },
    async mounted() {
        this.Allscores = await api.getScores();
        this.$nextTick(() => {
        const ctx = document.getElementById('scoreChart');

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: this.scores.map(s =>
                    new Date(s.Date).toLocaleDateString()
                ),
                datasets: [{
                    label: 'Score',
                    data: this.scores.map(s => s.Score),
                    fill: false,
                    tension: 0.3
                }]
            },
            options: {
                scales: {
                    y: {
                        min: 0,
                        max: 10
                    }
                }
            }
        });
    });
    },
    
    computed: {
    scores() {
        return this.Allscores.filter(score => score.Email == this.Email);
    },

    mean() {
        if (!this.Allscores.length) return 0;
        const sum = this.Allscores.reduce((a, b) => a + b.Score, 0);
        return sum / this.Allscores.length;
    },

    median() {
        if (!this.Allscores.length) return 0;

        const sorted = this.Allscores
            .map(s => s.Score)
            .sort((a, b) => a - b);

        const mid = Math.floor(sorted.length / 2);

        return sorted.length % 2
            ? sorted[mid]
            : (sorted[mid - 1] + sorted[mid]) / 2;
    },

    mode() {
        if (!this.Allscores.length) return '-';

        const freq = {};
        let max = 0;
        let mode = null;

        this.Allscores.forEach(s => {
            freq[s.Score] = (freq[s.Score] || 0) + 1;
            if (freq[s.Score] > max) {
                max = freq[s.Score];
                mode = s.Score;
            }
        });

        return mode;
    }
}
    
};
</script>

<style scoped>
.page {
  min-height: 100vh;
  padding: 30px;
  background: linear-gradient(135deg, #f5f7fa, #c3cfe2);
}

/* button */
.btn {
  display: inline-block;
  padding: 12px 20px;
  border-radius: 12px;
  background: #007aff;
  color: white;
  text-decoration: none;
  font-weight: bold;
  margin-bottom: 20px;
}

.btn:hover {
  background: #005fcc;
}

/* chart */
.chart-card {
  background: white;
  padding: 20px;
  border-radius: 16px;
  margin-bottom: 25px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.08);
}

/* history */
.history h2 {
  margin-bottom: 10px;
}

.list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.item {
  display: flex;
  justify-content: space-between;
  padding: 12px 16px;
  border-radius: 12px;
  background: white;
  box-shadow: 0 5px 15px rgba(0,0,0,0.06);
}

.date {
  font-size: 14px;
  color: #666;
}

.score {
  font-weight: bold;
  color: #4CAF50;
}

.empty {
  color: #999;
}

/* stats section */
.stats {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
}

/* each stat card */
.stat {
  flex: 1;
  background: white;
  padding: 15px;
  border-radius: 14px;
  text-align: center;
  box-shadow: 0 8px 20px rgba(0,0,0,0.06);
}

/* label */
.label {
  display: block;
  font-size: 13px;
  color: #888;
  margin-bottom: 5px;
}

/* value */
.value {
  font-size: 20px;
  font-weight: bold;
  color: #007aff;
}
</style>