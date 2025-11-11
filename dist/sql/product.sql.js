"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductSql = void 0;
exports.ProductSql = {
    getAll: "Select * from product_name order by id DESC",
    insert: "Insert into product_name (name,price,description,quantity) values ($1,$2,$3,$4) returning *",
    update: "update product_name set name=$1,price=$2,description=$3,quantity=$4 where id =$5",
    delete: "delete from product_name where id=$1",
    getById: "select * from product_name where id=$1"
};
//# sourceMappingURL=product.sql.js.map