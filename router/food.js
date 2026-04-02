import { Router } from "express";
import crypto from "node:crypto"
import FoodService from "../services/food.js";


const foodRouter = Router();


const foodService = new FoodService();
function generateUniqueId() {
    return crypto.randomUUID();
}
let foods = [
    { id: foodService.generateUniqueId(), name: "Akpu", price: 3000 }
];

foodRouter.get("/", (req, res) => {
    foodService.getFoods(req, res)
})

foodRouter.post("/", (req, res) => {
    const { name, price } = req.body
    const newFood = {
        id: generateUniqueId(),
        name,
        price
    };

    foods.push(newFood);
    res.status(201).json(foods)
});

foodRouter.put("/:id", (req, res) => {
    const { id } = req.params;
    const { name, price } = req.body;

    const food = foods.find((food) => food.id === id);
    if (food) {
        food.name = name;
        food.price = price;
        res.status(200).json(foods)
    } else {
        res.status(404).json({ message: "Food not found" })
    }

});

foodRouter.delete("/:id", (req, res) => {
    const { id } = req.params;
    const foodToDelete = foods.find((food) => food.id === id);
    if (foodToDelete) {
        const filteredFoods = foods.filter((food) => food.id != id);
        foods = filteredFoods;
        res.status(200).json(foods)
    } else {
        res.status(404).json({ message: "Food not found" })
    }
})
export default foodRouter;