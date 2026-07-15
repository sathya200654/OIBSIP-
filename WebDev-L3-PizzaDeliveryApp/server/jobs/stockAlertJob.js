const cron = require('node-cron');
const Inventory = require('../models/Inventory');
const { sendStockAlertEmail } = require('../utils/sendEmail');

const startStockAlertJob = () => {
  // Run every 30 minutes
  cron.schedule('*/30 * * * *', async () => {
    try {
      console.log('⏰ Running stock alert check...');

      const lowStockItems = await Inventory.find({
        $expr: { $lte: ['$quantity', '$threshold'] },
      });

      if (lowStockItems.length > 0) {
        console.log(`⚠️  ${lowStockItems.length} items below threshold:`);
        lowStockItems.forEach(item => {
          console.log(`   - ${item.name}: ${item.quantity}/${item.threshold}`);
        });

        await sendStockAlertEmail(lowStockItems);
        console.log('📧 Stock alert email sent to admin.');
      } else {
        console.log('✅ All stock levels healthy.');
      }
    } catch (error) {
      console.error('❌ Stock alert job error:', error.message);
    }
  });

  console.log('⏰ Stock alert cron job scheduled (every 30 minutes)');
};

module.exports = startStockAlertJob;
