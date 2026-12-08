import express from "express";
import { registerUser, loginUser, logoutUser } from "../controllers/authController.js";
import { deleteUser, updateUser, updatePassword } from "../controllers/authController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/auth/register", registerUser);
router.post("/auth/login", loginUser);
router.post("/auth/logout", logoutUser);
router.delete("/auth/deleteaccount", verifyToken, deleteUser);
router.put("/auth/updateprofile", verifyToken, updateUser);
router.put("/auth/password", verifyToken, updatePassword);
router.get("/auth/me", verifyToken, (req, res) => {
    res.json({
        user: req.user
    });
});

export default router;