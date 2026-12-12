export interface Food {
    id: string | number;
    foodName: string;
    description?: string;
    price: number;
    imageUrl?: string;
    foodImage?: string;
    categoryName?: string;
    category?: {
        id?: string | number;
        categoryName?: string;
        name?: string;
    };
    restaurantId?: string | number;
    restaurantName?: string;
}