import { DataTypes } from "sequelize";
import sequelize from "../conexión.js";

const Producto = sequelize.define(
  "Producto",
  {
    nombre: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },

    descripcion: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    imagen: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    precio: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },

    stock: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
     categoriaId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    tableName: "productos",
    timestamps: true,
    createdAt: "creado_en",
    updatedAt: "actualizado_en",
  }
);

export default Producto
