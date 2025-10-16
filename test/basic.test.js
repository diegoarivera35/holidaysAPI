/**
 * Simple test script to verify the application setup
 * Run with: node test/basic.test.js
 */

const http = require('http');

const testEndpoint = (path, method = 'GET', data = null) => {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 8000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      }
    };

    const req = http.request(options, (res) => {
      let responseData = '';
      res.on('data', (chunk) => {
        responseData += chunk;
      });
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          data: responseData
        });
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    if (data) {
      req.write(data);
    }
    req.end();
  });
};

async function runTests() {
  console.log('🧪 Starting basic application tests...\n');

  try {
    // Test 1: Health Check
    console.log('1. Testing health endpoint...');
    const healthResponse = await testEndpoint('/health');
    console.log(`   Status: ${healthResponse.statusCode === 200 ? '✅ PASS' : '❌ FAIL'}`);

    // Test 2: Home Page
    console.log('2. Testing home page...');
    const homeResponse = await testEndpoint('/');
    console.log(`   Status: ${homeResponse.statusCode === 200 ? '✅ PASS' : '❌ FAIL'}`);

    // Test 3: API Status
    console.log('3. Testing API status...');
    const statusResponse = await testEndpoint('/api/status');
    console.log(`   Status: ${statusResponse.statusCode === 200 ? '✅ PASS' : '❌ FAIL'}`);

    // Test 4: 404 Error
    console.log('4. Testing 404 handling...');
    const notFoundResponse = await testEndpoint('/nonexistent');
    console.log(`   Status: ${notFoundResponse.statusCode === 404 ? '✅ PASS' : '❌ FAIL'}`);

    console.log('\n🎉 Basic tests completed!');
    console.log('\nTo run the full application:');
    console.log('1. Make sure you have installed dependencies: npm install');
    console.log('2. Copy .env.example to .env and configure it');
    console.log('3. Start the server: npm run dev');
    console.log('4. Visit: http://localhost:8000');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.log('\nMake sure the server is running on port 8000');
    console.log('Start it with: npm run dev');
  }
}

// Only run tests if this file is executed directly
if (require.main === module) {
  runTests();
}

module.exports = { testEndpoint, runTests };