import axios from 'axios'

const instance = axios.create({
    baseURL: 'https://fakeapi.com/'
})

instance.interceptors.request.use(function (config) {
     console.log(config)  
       return config;
  }, function (error) {
    // Do something with request error
    return Promise.reject(error);
  });

// response interceptors
  instance.interceptors.response.use(function (response) {
    console.log(response)
    return response;
  }, function (error) {
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error
    return Promise.reject(error);
  });

export default instance