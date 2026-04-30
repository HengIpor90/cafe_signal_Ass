// Middleware for authentication and other related routes.

import express from "express";
import upload from "../middlewares/multer.js";   // ← Import here
import ServicesFood from '../controllers/services.food.controller.js';
import ServicesCoffees from "../controllers/services.coffee_and_drink.controller.js";

const router = express.Router();

// Correct usage of multer
router.post('/foods/add',
    upload,                    // ← multer middleware
    ServicesFood.AddFoodActivition
);
// Correct usage of multer
router.post('/drinks/add',
    upload,                    // ← multer middleware
    ServicesCoffees.AddCafeActivition
);




export default router;