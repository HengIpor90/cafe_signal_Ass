// routes/index.js
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import UserActivation from "../config/controllers/auth.controller.js";
import ServicesFood from "../config/controllers/services.food.controller.js";
// import { verifyToken } from "../middlewares/Token/info.token.js";

// Import multer component
import { uploadSingleImage, handleMulterError } from "../config/multer.js";
import ServicesCoffees from "../config/controllers/services.coffee_and_drink.controller.js";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// ======================
// User Routes
// ======================
router.get('/users', UserActivation.getUsers);
router.post('/register', UserActivation.register);
router.post('/login', UserActivation.login);

router.post('/forgot-password', UserActivation.forgotPassword);
router.get('/reset-password/:token', UserActivation.verifyResetToken);
router.post('/reset-password', UserActivation.resetPassword);
router.delete('/users/:id', UserActivation.deleteUser);

// ======================
// Food Routes
// ======================
router.get('/foods', ServicesFood.getFoodActivition);

// Add new food with image upload + error handling
router.post(
    '/foods/add',
    uploadSingleImage,      // Multer middleware
    handleMulterError,      // Handle upload errors
    ServicesFood.AddFoodActivition
);

// Update and Delete (no image upload here)
router.put('/foods/update/:id', ServicesFood.UpdatedFoodActivition);
router.delete('/foods/delete/:id', ServicesFood.DeletedFoodActivition);
router.delete('/foods/delete', ServicesFood.DeleteAllFoodActivition);
// ======================
// Drinks Routes
// ======================
router.get('/drinks', ServicesCoffees.getCafeActivition);

// Add new food with image upload + error handling
router.post(
    '/drinks/add',
    uploadSingleImage,      // Multer middleware
    handleMulterError,      // Handle upload errors
    ServicesCoffees.AddCafeActivition
);

// Update and Delete (no image upload here)
router.put('/drinks/update/:id', ServicesCoffees.UpdatedCafeActivition);
router.delete('/drinks/delete/:id', ServicesCoffees.DeletedCafeActivition);
router.delete('/drinks/delete', ServicesCoffees.DeleteAllCafeActivition);


// Serve uploaded images statically
const uploadDir = path.join(__dirname, '../uploads');
router.use('/uploads', express.static(uploadDir));

export default router;