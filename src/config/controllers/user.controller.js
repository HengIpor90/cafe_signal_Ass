import FoodModel from '../models/Food.model.js';

export const UserFoodController = {
    // ១. បង្ហាញម្ហូបទាំងអស់ (សម្រាប់ Home Screen)
    getAllFoods: async (req, res) => {
        try {
            const foods = await FoodModel.find().sort({ createdAt: -1 });
            res.status(200).json({
                success: true,
                count: foods.length,
                data: foods
            });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    },

    // ២. បង្ហាញម្ហូបលម្អិត (ពេល User ចុចលើរូបម្ហូបណាមួយ)
    getFoodById: async (req, res) => {
        try {
            const food = await FoodModel.findById(req.params.id);
            if (!food) {
                return res.status(404).json({ success: false, message: "រកមិនឃើញម្ហូបនេះទេ!" });
            }
            res.status(200).json({ success: true, data: food });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    },

    // ៣. ស្វែងរកម្ហូប (Search Function)
    searchFood: async (req, res) => {
        try {
            const { name } = req.query;
            const foods = await FoodModel.find({
                title: { $regex: name, $options: 'i' } // 'i' គឺរកទាំងអក្សរតូចនិងធំ
            });
            res.status(200).json({ success: true, data: foods });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    }
};