const ActivityLog = require('../models/ActivityLog');

/**
 * Log a user action to the activity log database.
 * @param {string} userId - ID of the user performing the action
 * @param {string} action - Action description (e.g., 'Created Product')
 * @param {string} entityType - Type of entity ('Product', 'Supplier', 'Purchase', 'Sale', 'Auth')
 * @param {string} entityName - Name or identifier of the entity
 */
const logActivity = async (userId, action, entityType, entityName) => {
  try {
    await ActivityLog.create({
      user: userId,
      action,
      entityType,
      entityName,
    });
  } catch (error) {
    console.error('Activity logging failed:', error);
  }
};

module.exports = logActivity;
