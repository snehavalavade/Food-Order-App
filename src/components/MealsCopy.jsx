import { useState, useEffect } from "react";
import MealItem from "./MealItem";

export default function Meals() {
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState();

    useEffect(() => {
        setIsLoading(true);
        async function mealData() {
            const response = await fetch("http://localhost:3000/meals");
            const meals = await response.json();
            {
                meals.map(() => (
                    <li key={meals.id}>
                        <img
                            src={`http://localhost:3000/${meals.image}`}
                            alt={meals.name}
                        />
                        <h3>{meals.name}</h3>
                        <span>{meals.price}</span>
                        <p>{meals.description}</p>
                    </li>
                ));
            }
            setData(meals);

            if (!response.ok) {
                throw new Error("Failed to fetch meals");
            }
        }
        mealData();
        setIsLoading(false);
    }, []);

    return (
        <section id="meals">
            <MealItem meal={data} />
        </section>
    );
}
