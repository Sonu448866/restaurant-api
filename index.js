import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
const PORT = process.env.PORT || 5000;

const restaurants = [
  {
    id: 19310144,
    restaurantName: "Mitron",
    image:
      "https://b.zmtcdn.com/data/pictures/4/19310144/bab7bda859f49b84486ef217ae839659_featured_v2.jpg",
    avgRating: 3.8,
    price: "₹2,500 for two",
    cuisines: ["North Indian", "European", "Continental", "Asian", "Chinese"],
    dishName: "Butter Chicken",
  },
  {
    id: 21318735,
    restaurantName: "BAĞLAMI",
    image:
      "https://b.zmtcdn.com/data/pictures/5/21318735/aabee9719821f5eb49192aa7e99dd911_featured_v2.jpg",
    avgRating: 4.3,
    price: "₹2,800 for two",
    cuisines: ["Asian", "Japanese", "Italian", "Pizza"],
    dishName: "Sushi Platter",
  },
  {
    id: 18583747,
    restaurantName: "The Little Easy Bandra",
    image:
      "https://b.zmtcdn.com/data/pictures/7/18583747/3928353be84ce64d912ca7abd7cc6a6c_featured_v2.jpg",
    avgRating: 4.0,
    price: "₹2,000 for two",
    cuisines: ["American", "Italian", "Pizza", "Seafood"],
    dishName: "Loaded Burgers",
  },
  {
    id: 21271451,
    restaurantName: "Novaara",
    image:
      "https://b.zmtcdn.com/data/pictures/1/21271451/131b865420722b3ec47b942a01493b16_featured_v2.jpg",
    avgRating: 4.3,
    price: "₹2,000 for two",
    cuisines: ["North Indian", "Continental", "Chinese", "Desserts"],
    dishName: "Paneer Tikka",
  },
  {
    id: 18357374,
    restaurantName: "Veranda - Bandra",
    image:
      "https://b.zmtcdn.com/data/pictures/4/18357374/d3afb20827cd38dc927f412ab66b16c3_featured_v2.jpg",
    avgRating: 4.3,
    price: "₹1,900 for two",
    cuisines: ["North Indian", "Biryani", "South Indian", "Pizza"],
    dishName: "Chicken Biryani",
  },
  {
    id: 21168254,
    restaurantName: "Mokai",
    image:
      "https://b.zmtcdn.com/data/pictures/4/21168254/85ae2f2ad438cbd630de852f54e335f6_featured_v2.jpg",
    avgRating: 4.0,
    price: "₹1,400 for two",
    cuisines: ["Cafe", "Asian", "Thai", "Coffee"],
    dishName: "Poke Bowl",
  },
];
app.get("/", (req, res) => {
  res.send("Restaurant API is live 🚀");
});

app.get("/api/restaurents", (req, res) => {
  res.json(restaurants);
});
app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
