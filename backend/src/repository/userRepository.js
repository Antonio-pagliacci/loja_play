const db = require("../config/db");

const findByLogin = (login, valor) => {
  const sql = "select * from usuarios where login = ?";
  db.query(sql, [login], valor);
};

const createUser = (login, hashPassword, valor) => {
  const sql = "insert into usuarios (login, senha) values (?, ?)";
  db.query(sql, [login, hashPassword], valor);
};

module.exports = {
  findByLogin,
  createUser,
};
