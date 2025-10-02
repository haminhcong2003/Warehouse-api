"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("WarehouseProducts", [
      { warehouseId: 1, productId: 1, quantity: 100, createdAt: new Date(), updatedAt: new Date() },
      { warehouseId: 1, productId: 2, quantity: 200, createdAt: new Date(), updatedAt: new Date() },
      { warehouseId: 2, productId: 1, quantity: 50, createdAt: new Date(), updatedAt: new Date() },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("WarehouseProducts", null, {});
  }
};
