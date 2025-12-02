import express from "express";
import {
    // getProfile,
    login,
    signup,
    // logout
} from "../controllers/userController";

const router = express.Router();

// router.get("/profile", getProfile);
router.post("/login", login);
router.post("/signup", signup);
// router.post("/logout", logout);

export default router;