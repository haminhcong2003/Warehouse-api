'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('WarehouseProducts', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      warehouseId: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      productId: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      quantity: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

    // Thêm unique cho cặp warehouseId + productId
    await queryInterface.addConstraint('WarehouseProducts', {
      fields: ['warehouseId', 'productId'],
      type: 'unique',
      name: 'unique_warehouse_product'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('WarehouseProducts');
  }
};
