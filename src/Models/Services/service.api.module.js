import mongoose from "mongoose";

// ១. បង្កើត Schema សម្រាប់ Coffee
const CoffeeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    orders: { type: String, required: true },
    rating: { type: Number, required: true },
    category: { type: String, default: "coffee" }
}, { timestamps: true });

// ២. បង្កើត Schema សម្រាប់ Food
const FoodSchema = new mongoose.Schema({
    title: { type: String, required: true, },
    price: { type: Number, required: true, },
    image: { type: String, required: true, },
    rating: { type: Number, required: true },
    orders: { type: String, required: true },
    category: { type: String, default: "food" }
}, { timestamps: true });


// ៣. បង្កើត Model (ឆែកមើលថាបើមានហើយ ឱ្យប្រើរបស់ចាស់ បើអត់ទើបបង្កើតថ្មី)
const CoffeeModel = mongoose.models.Drink || mongoose.model('Drink', CoffeeSchema);
const FoodModel = mongoose.models.Food || mongoose.model('Food', FoodSchema);

// ៤. Export ចេញទៅប្រើ
export { CoffeeModel, FoodModel };