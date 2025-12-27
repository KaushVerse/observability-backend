export const getUsers = (req, res) => {
  res.json([{ id: 1, name: "Kaush" }]);
};

export const createUser = (req, res) => {
  res.status(201).json({
    message: "User created",
    body: req.body,
  });
};
