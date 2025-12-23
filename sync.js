const sequelize = require('./config/db');
require('./models');

sequelize.sync({ alter: true })
  .then(() => {
    console.log('✅ Tables synced');
    process.exit();
  })
  .catch(err => {
    console.error('❌ Sync error:', err);
  });
