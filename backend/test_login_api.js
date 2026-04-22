const axios = require('axios');

async function testLogin() {
    try {
        const res = await axios.post('http://localhost:5000/api/auth/login', {
            phone: 'admin',
            password: '123456'
        });
        console.log("SUCCESS:", res.data);
    } catch (err) {
        console.error("FAIL:", err.response?.data || err.message);
    }
}

testLogin();
