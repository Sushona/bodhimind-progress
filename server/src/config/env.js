const validateEnv = () => {
  const required = ['PORT', 'NODE_ENV'];
  const missing = required.filter(key => !process.env[key]);

  if (missing.length > 0) {
    console.log(' Missing environment variables:', missing.join(', '));
    return false;
  }

  if (!process.env.JWT_SECRET) {
    console.log('JWT_SECRET not set - using default (not for production)');
    process.env.JWT_SECRET = 'default-jwt-secret-for-development';
  }

  return true;
};

module.exports = { validateEnv };