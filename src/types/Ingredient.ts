import type DishComponent from "./DishComponent.ts";

export default interface Ingredient {
    id: number;
    name: string;
    calories: number;
    carbs: number;
    protein: number;
    fat: number;
    dishComponents: DishComponent[];
}