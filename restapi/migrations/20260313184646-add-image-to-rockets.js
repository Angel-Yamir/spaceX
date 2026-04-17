'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    // Aquí le decimos a la DB: "En la tabla Rockets, añade la columna image"
    await queryInterface.addColumn('Rockets', 'image', {
      type: Sequelize.STRING,
      allowNull: true,
    });
  },

  async down (queryInterface, Sequelize) {
    // Aquí le decimos cómo deshacer el cambio si algo sale mal
    await queryInterface.removeColumn('Rockets', 'image');
  }
};