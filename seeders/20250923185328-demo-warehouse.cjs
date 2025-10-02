"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("Warehouses", [
      {
        name: "Main Warehouse",
        location: "Hanoi",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Secondary Warehouse",
        location: "Ho Chi Minh City",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Warehouses", null, {});
  },
};
