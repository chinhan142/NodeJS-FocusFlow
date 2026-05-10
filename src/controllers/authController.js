const register = async (req, res) => {
  console.log("Register is running");
  res.status(200).json({
    message: "Register are running!",
  });
};

const login = async (req, res) => {
  console.log("Login is running");
};

const logout = async (req, res) => {
  console.log("Logout is running");
};

// Remember to export the function
export { register, login, logout };
