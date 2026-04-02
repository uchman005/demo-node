export default class FoodService {
    constructor() {

    }
    generateUniqueId() {
        return crypto.randomUUID();
    }

    getFoods(req, res) {
        console.log(req.query);
        //asc | desc
        const { sort } = req.query;
        if (sort) {

            if (sort === 'asc') {
                return res.status(200).json(foods.sort((a, b) => a.price - b.price))
            }
            else if (sort === 'desc') {
                return res.status(200).json(foods.sort((a, b) => b.price - a.price))
            }
        }
        else
            return res.status(200).json(foods)
    }
}