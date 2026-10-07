const register = async (req, res) => {
  try {
    res.json({
      message: "authcontroller is working",
    });
  } catch (error) {
    console.log(error);
  }
};

export default register;
