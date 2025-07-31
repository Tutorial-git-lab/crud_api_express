const { oauth2client } = require("../googleConfig");
const { default: axios } = require("axios");
const { default: userModel } = require("../models/userModel");
const jwt = require("jsonwebtoken");
const passport = require("passport");
const googleLogin = async (req, res) => {
  try {
    const { code } = req.query;
    const googleRes = await oauth2client.getToken(code);
    oauth2client.setCredentials(googleRes.tokens);

    const userRes = await axios.get(
      `https://www.googleapis.com/oauth2/v2/userinfo`
    );
    const { email, name, picture } = userRes.data;
    let user = await userModel.findOne({ email });
    if (!user) {
      user = new userModel.create({
        name,
        email,
        image,
      });
    }
    const { _id } = user;
    const token = jwt.sign({ _id, email }, process.env.GOOGLE_CLIENT_SECRET, {
      expiresIn: process.env.TIMEOUT,
    });
    return res.status(200).json({
      messege: "Success",
      token,
      user,
    });
  } catch (error) {
    res.status(500).json({
      messege: "internal server error",
    });
  }
};
module.exports = {
  googleLogin,
};
