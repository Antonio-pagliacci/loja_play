const service = require("../service/authService");

const register = (req, res) => {
  const { login, senha } = req.body;
  service.register(login, senha, (error, result) => {
    if (error) return res.status(500).json({ error: error });
    res.status(201).json({ message: "Usuario registrado com sucesso." });
  });
};

const login = (req, res) => {
  const { login, senha } = req.body;
  service.login(login, senha, (error, result) => {
    if (error) res.status(401).json({ erro: error });
    res.status(200).json(result);
  });
};

module.exports = {
  register,
  login
};
