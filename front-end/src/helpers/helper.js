import axios from 'axios';
import Vue from 'vue';
import VueFlashMessage from 'vue-flash-message';
import 'vue-flash-message/dist/vue-flash-message.min.css';

Vue.use(VueFlashMessage, {
    messageOptions: {
        timeout: 3000,
        pauseOnInteract: true
    }
});
const vm = new Vue();   
const baseURL = 'http://localhost:3000/';

// const handleError = fn => (...params) =>
//   fn(...params).catch(error => {
//     console.log(error);
//   });
const handleError = fn => async (...params) => {
  try {
    return await fn(...params);
  } catch (error) {
    console.error("API ERROR:", error.response?.data || error);
    throw error; // 🔥 THIS FIXES EVERYTHING
  }
};

export const api = {
  getIssue: handleError(async id => {
    const res = await axios.get(baseURL+'issues/' + id);
    return res.data;
  }),
  //calls server/routes.vocabRoutes.js
  getIssues: handleError(async () => {
    const res = await axios.get(baseURL+'issues/');
    return res.data;
  }),
  deleteIssue: handleError(async id => {
    const res = await axios.delete(baseURL+'issues/' + id);
    return res.data;
  }),
  createIssue: handleError(async payload => {
    const res = await axios.post(baseURL+'issues/', payload);
    return res.data;
  }),
  updateIssue: handleError(async payload => {
    const res = await axios.put(baseURL+'issues/' + payload._id, payload);
    return res.data;
  }),
  createUser: handleError(async payload => {
    const res = await axios.post(baseURL+'users', payload);
    //tail after baseURL should match UserInfoRoutes.js 
    return res.data;
  }),
  loginUser: handleError(async payload => {
    const res = await axios.post(baseURL + 'login', payload);
    return res.data;
  }),
  getUser: handleError(async email => {
    const res = await axios.get(baseURL + 'users/' + email);
    return res.data;
  }),
  addScore: handleError(async payload => {
    const res = await axios.post(baseURL + 'scores', payload);
    return res.data;
  }),
  getScores: handleError(async () => {
    const res = await axios.get(baseURL + 'scores');
    return res.data;
  })
  

};