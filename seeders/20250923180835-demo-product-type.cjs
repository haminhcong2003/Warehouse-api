'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('ProductTypes', [
      {
        name: 'Cát xây dựng',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Xi măng',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Gạch đỏ',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Sắt thép',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Đá xây dựng',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('ProductTypes', null, {});
  }
};
