const { googleLogin } = require("../controller/authController");

const router = required("express").router();

router.get("/text", (req, res) => {
  res.send("test pass");
});

router.post("/google ", googleLogin);

module.exports = router;
