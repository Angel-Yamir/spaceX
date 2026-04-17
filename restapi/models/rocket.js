'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Rocket extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Rocket.init({
    name: DataTypes.STRING,
    image: DataTypes.STRING,
    type: DataTypes.STRING,
    active: DataTypes.BOOLEAN,
    stages: DataTypes.INTEGER,
    height: DataTypes.FLOAT,
    description: DataTypes.TEXT
  }, {
    sequelize,
    modelName: 'Rocket',
  });
  return Rocket;
};