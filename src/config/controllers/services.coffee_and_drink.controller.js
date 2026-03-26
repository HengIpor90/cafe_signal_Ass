import { CoffeeModel } from "../../Models/Services/service.api.module.js";

const ServicesCoffees = {
    getCafeActivition: async (req, res) => {
        try {
            const coffees = await CoffeeModel.find({}).sort({ createdAt: -1 }); // Add your CoffeeModel import
            res.status(200).json(coffees);
        } catch (error) {
            console.error('Get coffees error:', error);
            res.status(500).json({ message: "Server error", error: error.message });
        }
    },

    AddCafeActivition: async (req, res) => {
        try {
            if (!req.file) return res.status(400).json({ error: "Please choose an image." });
            if (!req.body.title || !req.body.price) {
                return res.status(400).json({ error: "Please enter title and price" });
            }
            const fileImage = req.file.filename;
            const { title, price, rating = 4.5, orders } = req.body;
            const existTitle = await CoffeeModel.findOne({
                title: title
            });
            if (existTitle) return res.status(400).json({
                success: false,
                message: "error title"
            })
            const existfile = await CoffeeModel.findOne({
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
            const newProduct = new CoffeeModel({
                title,
                price: Number(price),
                rating: rating ? Number(rating) : 4.5,
                orders: orders ? String(orders) : "No good !",
                image: imagePath,
            });

            await newProduct.save();
            res.status(201).json({ success: true, data: newProduct });
        } catch (error) {
            console.error("Add coffee error:", error);
            res.status(500).json({ error: error.message });
        }
    },

    // ✅ FIXED & IMPROVED Update Method
    UpdatedCafeActivition: async (req, res) => {
        try {
            const { id } = req.params;
            // Basic validation
            // let UpdateData = {image.req.body};


            if (!id) {
                return res.status(400).json({ message: "Coffee ID is required" });
            }

            // Optional: Validate that at least one field is being updated
            if (Object.keys(req.body).length === 0) {
                return res.status(400).json({ message: "No update data provided" });
            }


            const updated = await CoffeeModel.findByIdAndUpdate(
                id,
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

    DeletedCafeActivition: async (req, res) => {
        try {
            const deleted = await CoffeeModel.findByIdAndDelete(req.params.id);
            if (!deleted) return res.status(404).json({ message: "Coffee not found" });
            res.status(200).json({ message: "Deleted successfully" });
        } catch (error) {
            console.error("Delete error:", error);
            res.status(500).json({ error: error.message });
        }
    },

    DeleteAllCafeActivition: async (req, res) => {
        try {
            const result = await CoffeeModel.deleteMany({});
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
export default ServicesCoffees;


