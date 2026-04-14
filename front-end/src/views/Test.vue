<template>
  <div class="test-page">
    <h1 class="title">Test Your Knowledge</h1>

    <!-- SCORE -->
    <div class="score" v-if ="currentIndex < shuffledIssues.length">
    Score: {{ score }} | Question {{ currentIndex + 1 }} / {{ shuffledIssues.length }}
    </div>

    <!-- QUESTION CARD -->
    <div v-if="currentQuestion" class="card">
      
      <div class="issue-code">
        {{ currentQuestion.IssueCode }}
      </div>

      <!-- IMAGE (optional) -->
      <img 
        v-if="currentQuestion.ImageURL" 
        :src="currentQuestion.ImageURL" 
        class="question-image"
      />

      <!-- OPTIONS -->
      <div class="options">
        <button
          v-for="(option, index) in options"
          :key="index"
          class="option-btn"
          :class="getOptionClass(option)"
          @click="selectAnswer(option)"
          :disabled="answered"
        >
          {{ option }}
        </button>
      </div>

      <!-- NEXT BUTTON -->
      <button 
        v-if="answered" 
        class="next-btn"
        @click="nextQuestion"
      >
        Next
      </button>
    </div>
    <!-- END SCREEN -->
    <div v-if="finished" class="card">
    <h2>🎉 Quiz Completed!</h2>
    <p>Your Score: {{ score }} / {{ shuffledIssues.length }}</p>

    <button class="next-btn" @click="restartGame">
        Play Again
    </button>
    </div>
  </div>
</template>

<script>
    import { api } from '../helpers/helper';

    export default {
    name: "Test",

    data() {
        return {
        score: 0,
        answered: false,
        currentQuestion: null,
        options: [],

        issues: [],
        shuffledIssues: [],
        currentIndex: 0,
        finished: false
        };
    },

    async mounted() {
        this.issues = await api.getIssues();

        // shuffle once
        this.shuffledIssues = [...this.issues].sort(() => 0.5 - Math.random());

        this.loadQuestion();
    },

    methods: {
        // 🎯 Load question by index
        async loadQuestion() {
        this.answered = false;

        if (this.currentIndex >= this.shuffledIssues.length) {
            this.finished = true;
            this.currentQuestion = null;
            await api.addScore({
                Email: localStorage.getItem('email'),
                Score: Math.ceil((this.score / this.shuffledIssues.length) * 100) / 10
            });
            return;
        }

        this.currentQuestion = this.shuffledIssues[this.currentIndex];

        const correct = this.currentQuestion.Solution;

        const wrong = this.issues
            .filter(i => i.Solution !== correct)
            .sort(() => 0.5 - Math.random())
            .slice(0, 3)
            .map(i => i.Solution);

        this.options = [correct, ...wrong].sort(() => 0.5 - Math.random());
        },

        selectAnswer(option) {
        if (this.answered) return;

        this.answered = true;

        if (option === this.currentQuestion.Solution) {
            this.score++;
        }
        },

        nextQuestion() {
        this.currentIndex++;
        this.loadQuestion();
        },

        getOptionClass(option) {
        if (!this.answered) return "";

        if (option === this.currentQuestion.Solution) {
            return "correct";
        }

        return "wrong";
        },

        restartGame() {
        this.score = 0;
        this.currentIndex = 0;
        this.finished = false;
        this.shuffledIssues = [...this.issues].sort(() => 0.5 - Math.random());
        this.loadQuestion();
        }
    }
    };
</script>

<style scoped>
.test-page {
  max-width: 600px;
  margin: 0 auto;
}

.title {
  font-size: 28px;
  margin-bottom: 10px;
  color: #1d1d1f;
}

.score {
  margin-bottom: 15px;
  font-size: 14px;
  color: #6e6e73;
}

/* CARD */
.card {
  padding: 25px;
  border-radius: 20px;
  background: rgba(255,255,255,0.85);
  backdrop-filter: blur(20px);
  box-shadow: 0 5px 20px rgba(0,0,0,0.08);
  text-align: center;
}

/* ISSUE */
.issue-code {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 15px;
}

/* IMAGE */
.question-image {
  width: 100%;
  max-height: 180px;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 15px;
}

/* OPTIONS */
.options {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.option-btn {
  padding: 12px;
  border-radius: 12px;
  border: 1px solid #d2d2d7;
  background: #fff;
  cursor: pointer;
  transition: 0.2s;
  text-align: left;
}

.option-btn:hover {
  border-color: #0071e3;
}

/* FEEDBACK */
.option-btn.correct {
  background: rgba(52,199,89,0.2);
  border-color: #34c759;
}

.option-btn.wrong {
  background: rgba(255,59,48,0.15);
  border-color: #ff3b30;
}

/* NEXT BUTTON */
.next-btn {
  margin-top: 15px;
  padding: 10px 15px;
  border-radius: 12px;
  border: none;
  background: #0071e3;
  color: white;
  cursor: pointer;
}

.next-btn:hover {
  background: #005bb5;
}
</style>