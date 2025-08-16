import { Router } from "express";
import product from "./product/product";


const router = Router();

router.use("/api", product)

export default router;