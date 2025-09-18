const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const HealthCheck = sequelize.define('HealthCheck', {
    check_id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true
    },
    check_datetime: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'health_checks',
    timestamps: false,
    indexes: [{ fields: ['check_datetime'] }]
  });

  return HealthCheck;
};
