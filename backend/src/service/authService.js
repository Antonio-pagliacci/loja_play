const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const repo = require("../repository/userRepository");

const register = (login, senha, valor) => {
  // bcrypt sendo usado na senha -> hash
  bcrypt.hash(senha, 10, (error, hash) => {
    if (error) return valor(error);
    repo.createUser(login, hash, valor);
  });
};

const login = (login, senha, valor) => {
  repo.findByLogin(login, (error, result) => {
    if (error || result.length === 0) return valor("Usuario não encontrado.");
    const user = result[0];
    bcrypt.compare(senha, user.senha, (error, match) => {
      if (error || !match) return valor("Senha inválida.");
      const token = jwt.sign(
        { id: user.id, login: user.login },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );
      valor(null, { token });
    });
  });
};

module.exports = {
  register,
  login,
};
