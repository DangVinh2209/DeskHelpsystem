<template>
  <form action="#" @submit.prevent="onSubmit">
    <p v-if="errorsPresent" class="error">Please fill out both fields!</p>

    <div class="ui labeled input fluid">
      <div class="ui label">
        <i ></i> Issue Code
      </div>
      <input type="text" placeholder="Enter word..." v-model="issue.IssueCode" />
    </div>

    <div class="ui labeled input fluid">
      <div class="ui label">
        <i ></i> Solution
      </div>
      <input type="text" placeholder="Enter word..." v-model="issue.Solution" />
    </div>

    <button class="positive ui button">Submit</button>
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
          Solution:''
        };
      }
    }
  },
  data() {
    return {
      errorsPresent: false
    };
  },
  methods: {
    onSubmit: function() {
      console.log("FORM SUBMITTED"); // 👈 add this
      if ( this.issue.IssueCode==='' || this.issue.Solution===''){
        this.errorsPresent=true;
      }else{
        this.$emit('createOrUpdate',this.issue)
      }
    }
  }
};
</script>