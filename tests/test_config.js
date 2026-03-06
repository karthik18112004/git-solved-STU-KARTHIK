/**
 * Configuration tests
 */
const assert = require('assert');

// Test production config
function testProductionConfig() {
  const config = require('../config/database-config.json');
  assert(config.production, 'Production config must exist');
  assert(config.production.connection.ssl_mode === 'require', 'Production must use SSL');
  console.log('✓ Production config test passed');
}

// Test development config
function testDevelopmentConfig() {
  const config = require('../config/database-config.json');
  assert(config.development, 'Development config must exist');
  console.log('✓ Development config test passed');
}

testProductionConfig();
testDevelopmentConfig();
