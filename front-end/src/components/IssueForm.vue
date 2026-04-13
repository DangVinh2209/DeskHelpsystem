<template>
  <form class="apple-form" @submit.prevent="onSubmit">
    
    <p v-if="errorsPresent" class="error">
      Please fill out both fields
    </p>

    <!-- Issue Code -->
    <div class="form-group">
      <label>Issue Code</label>
      <input 
        type="text" 
        placeholder="Enter issue code"
        v-model="issue.IssueCode"
      />
    </div>

    <!-- Solution -->
    <div class="form-group">
      <label>Solution</label>
      <input 
        type="text" 
        placeholder="Enter solution"
        v-model="issue.Solution"
      />
    </div>

    <div class="form-group">
      <label>Field</label>

      <select v-model="issue.Field" required>
        <option disabled value="">-- Select a field --</option>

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

    <div class="form-group">
      <label>Upload Image</label>

      <input 
        type="file" 
        @change="handleFileUpload"
        accept="image/*"
      />

      <!-- Preview -->
      <img 
        v-if="previewImage" 
        :src="previewImage" 
        class="preview"
      />
    </div>

    <!-- Actions -->
    <div class="form-actions">
      <button class="btn primary">Save</button>
    </div>

  </form>
</template>

<script>
export default {
  name: 'issue-form',
  // props is used to pass data from parent component to child component, in this case, we pass issue object from New.vue to IssueForm.vue, and we can use v-model to bind the input fields to the issue object properties, so that when user input data, it will update the issue object in New.vue, and when user submit the form, it will emit an event to New.vue with the issue object.
  props: {
    issue: {
      type: Object,
      required: false,
      default:()=>{
        return{
          IssueCode:'',
          Solution:'',
          Field:'Other',
          ImageURL:''
        };
      }
    }
  },
  
  data() {
    return {
      errorsPresent: false,
      selectedFile: null,
      previewImage: null
    };
  },

  methods: {
    handleFileUpload(event) {
      const file = event.target.files[0];
      if (!file) return;

      this.selectedFile = file;

      // preview image
      this.previewImage = URL.createObjectURL(file);
    },

    async onSubmit() {
      if (this.issue.IssueCode.trim() === '' || this.issue.Solution.trim() === '') {
        this.errorsPresent = true;
        return;
      }

      // ✅ upload image first
      if (this.selectedFile) {
        const formData = new FormData();
        formData.append("image", this.selectedFile);

        const res = await fetch("http://localhost:3000/upload", {
          method: "POST",
          body: formData
        });

        const data = await res.json();

        // data.imageUrl is the url of the uploaded image returned from server, we need to save it to issue object before emitting to parent component, so that it can be saved to database along with other issue details.
        this.issue.ImageURL = data.imageUrl;
      }

      this.$emit('createOrUpdate', this.issue);
    }
  }
};
</script>

<style scoped>
.apple-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* ERROR */
.error {
  background: rgba(255,59,48,0.1);
  color: #ff3b30;
  padding: 10px;
  border-radius: 10px;
  font-size: 13px;
}

/* GROUP */
.form-group {
  display: flex;
  flex-direction: column;
}

/* LABEL */
.form-group label {
  font-size: 13px;
  color: #6e6e73;
  margin-bottom: 6px;
}

/* INPUT */
.form-group input {
  padding: 12px;
  border-radius: 12px;
  border: 1px solid #d2d2d7;
  font-size: 14px;
  transition: all 0.2s ease;
}

/* FOCUS EFFECT (Apple style glow) */
.form-group input:focus {
  outline: none;
  border-color: #0071e3;
  box-shadow: 0 0 0 3px rgba(0,113,227,0.2);
}

/* SELECT (match input style) */
.form-group select {
  padding: 12px;
  border-radius: 12px;
  border: 1px solid #d2d2d7;
  font-size: 14px;
  background: #fff;
  appearance: none; /* remove default arrow */
  -webkit-appearance: none;
  -moz-appearance: none;
  transition: all 0.2s ease;

  /* custom arrow */
  background-image: url("data:image/svg+xml;utf8,<svg fill='%236e6e73' height='20' viewBox='0 0 20 20' width='20' xmlns='http://www.w3.org/2000/svg'><path d='M5 7l5 5 5-5z'/></svg>");
  background-repeat: no-repeat;
  background-position: right 12px center;
  background-size: 16px;
}

/* FOCUS like input */
.form-group select:focus {
  outline: none;
  border-color: #0071e3;
  box-shadow: 0 0 0 3px rgba(0,113,227,0.2);
}

/* DISABLED placeholder style */
.form-group select:invalid {
  color: #6e6e73;
}

/* BUTTON */
.form-actions {
  margin-top: 10px;
}

.btn {
  padding: 12px;
  border-radius: 12px;
  border: none;
  font-size: 14px;
  cursor: pointer;
  transition: 0.2s;
}

.btn.primary {
  background: #0071e3;
  color: white;
}

.btn.primary:hover {
  background: #005bb5;
}
.preview {
  margin-top: 10px;
  width: 100%;
  max-height: 150px;
  object-fit: cover;
  border-radius: 12px;
}
</style>