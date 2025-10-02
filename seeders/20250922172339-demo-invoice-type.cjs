 'use strict';
 module.exports = {
 async up(queryInterface, Sequelize) {
  await queryInterface.bulkInsert("InvoiceTypes", [
    { name: "Import", createdAt: new Date(), updatedAt: new Date() },
    { name: "Export", createdAt: new Date(), updatedAt: new Date() },
  ]);
},
 async down(queryInterface, Sequelize) {
  await queryInterface.bulkDelete("InvoiceTypes", null, {});
}
};