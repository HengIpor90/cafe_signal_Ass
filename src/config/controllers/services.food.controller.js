import { FoodModel } from "../../Models/Services/service.api.module.js";

const ServicesFood = {
    getFoodActivition: async (req, res) => {
        try {
            const Food = await FoodModel.find({}).sort({ createdAt: -1 });
            res.status(200).json(Food);
        } catch (error) {
            console.error('Get food error:', error);
            res.status(500).json({ message: "Server error", error: error.message });
        }
    },

    AddFoodActivition: async (req, res) => {
        try {
            // ១. ឆែករូបភាព
            if (req.file == req.image) {
                return res.status(400).json({ success: false, error: "សូមជ្រើសរើសរូបភាព!" });
            }
            if (!req.body.title) {
                return res.status(400).json({ error: "Please enter title and price" });
            }

            const { title, price, rating = 4.5, orders } = req.body;

            const existingProduct = await FoodModel.findOne({ title: title });
            // ២. ឆែកទិន្នន័យចាំបាច់

            // ៣. ឆែកឈ ្មោះផលិតផលស្ទួន (កុំឱ្យជាន់គ្នា)
            if (existingProduct) {
                return res.status(400).json({ success: false, error: "ផលិតផលនេះមានរួចហើយ!" });
            }
            const fileImage = req.file.filename;
            const existfile = await FoodModel.findOne({
                image: { $regex: fileImage }
            });
            if (existfile) {
                return res.status(400).json({
                    success: false,
                    message: "error images"
                });
            };

            // ៤. បង្កើត Object ថ្មី
            const imagePath = `/uploads/${fileImage}`;
            const newProduct = new FoodModel({
                title,
                price: Number(price),
                rating: rating ? Number(rating) : 4.5,
                orders: orders ? String(orders) : "No good !",
                image: imagePath,
            });

            // ៥. រក្សាទុក
            await newProduct.save();

            res.status(201).json({
                success: true,
                message: "បន្ថែមបានជោគជ័យ!",
                data: newProduct
            });

        } catch (error) {
            console.error("Add food error:", error);
            res.status(500).json({ success: false, error: error.message });
        }
    },
    // ✅ FIXED & IMPROVED Update Method

    UpdatedFoodActivition: async (req, res) => {
        try {
            const { id } = req.params;

            // Basic validation
            if (!id) {
                return res.status(400).json({ message: "Coffee Food is required" });
            }

            // Optional: Validate that at least one field is being updated
            if (Object.keys(req.body).length === 0) {
                return res.status(400).json({ message: "No update data provided" });
            }

            const updated = await FoodModel.findByIdAndUpdate(
                id,                    // Use the ID from params
                req.body,              // Fields to update (title, price, rating, etc.)
                {
                    new: true,         // Return the updated document
                    runValidators: true, // Run model validation rules
                    upsert: false      // Do NOT create new document if not found
                }
            );

            if (!updated) {
                return res.status(404).json({
                    message: "Coffee not found with this ID"
                });
            }

            res.status(200).json({
                success: true,
                message: "Coffee updated successfully",
                data: updated
            });

        } catch (error) {
            console.error("Update Coffee Error:", error);

            // Better error handling for common issues
            if (error.name === 'CastError') {
                return res.status(400).json({ message: "Invalid Coffee ID format" });
            }
            if (error.name === 'ValidationError') {
                return res.status(400).json({
                    message: "Validation failed",
                    errors: error.errors
                });
            }

            res.status(500).json({
                success: false,
                message: "Server error while updating coffee",
                error: error.message
            });
        }
    },

    DeletedFoodActivition: async (req, res) => {
        try {
            const deleted = await FoodModel.findByIdAndDelete(req.params.id);
            if (!deleted) return res.status(404).json({ message: "Coffee not found" });
            res.status(200).json({ message: "Deleted successfully" });
        } catch (error) {
            console.error("Delete error:", error);
            res.status(500).json({ error: error.message });
        }
    },
    DeleteAllFoodActivition: async (req, res) => {
        try {
            const result = await FoodModel.deleteMany({});
            if (result.deletedCount === 0) {
                return res.status(401).json({
                    success: false,
                    message: "Not data for Deletes."
                })
            }
            res.status(200).json({
                success: true,
                messages: "Deleted data coffee all.",
                count: result.deletedCount
            });
        } catch (error) {
            console.error("Deleted All Error", error);
            res.status(900).json({
                success: false,
                message: "There is a technical problem with the data.",
            });
        }
    }
};
export default ServicesFood;
