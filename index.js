const axios = require('axios');

// Replace this with your target render home get API
const API_URL = 'https://namaexpressbackend.onrender.com/';

// Function to call the API
async function callApi() {
    try {
        const response = await axios.get(API_URL);
        console.log('API Response:', response.data);
    } catch (error) {
        console.error('Error calling API:', error.message);
    }
}

// Call API every 10 minute (60000 ms)
setInterval(callApi, 300000);

// Call immediately on start
callApi();
