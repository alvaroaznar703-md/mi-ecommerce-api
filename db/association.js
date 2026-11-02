import Producto from "./models/producto.js";
import Categoria from "./models/categoria.js";


Categoria.hasMany(Producto, {
  foreignKey: "categoriaId",
});


Producto.belongsTo(Categoria, {
  foreignKey: "categoriaId",
});

export { Producto, Categoria };
