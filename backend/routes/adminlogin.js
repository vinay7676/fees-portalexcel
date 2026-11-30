import express from "express";
import {
  createadmin,
  loginadmin,
  logoutadmin,
  getcookie,
  updatepassword
} from "../controller/adminlogin.js";
const router = express.Router();

router.post("/createadmin", createadmin);
router.post("/loginadmin", loginadmin);
router.post("/logoutadmin", logoutadmin);
router.get("/getcookie", getcookie);
router.post("/update/:id", updatepassword);

export default router;
