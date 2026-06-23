// const express = require("express");

// const router = express.Router();
// const {
//     signup,
//     login
// } = require("../controllers/authController");
// const authMiddleware = require("../middleware/authMiddleware");

// router.post("/signup", signup);


// router.post("/login", login);

// router.get(
//     "/dashboard",
//     authMiddleware,
//     (req,res)=>{
//         res.json({
//             message:"Dashboard accessible"
//         });
//     }
// );


// module.exports = router;
const express = require("express");

const router = express.Router();

const {
  signup,
  login,
  getProfile
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/signup", signup);

router.post("/login", login);

router.get(
  "/dashboard",
  authMiddleware,
  (req, res) => {
    res.json({
      message: "Dashboard accessible",
      user: req.user,
    });
  }
);
router.get(
  "/profile",
  authMiddleware,
  getProfile
);

module.exports = router;