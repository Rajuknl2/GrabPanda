
export interface Restaurant {
    id: string;
    restaurantName: string;
    description: string;
    imageUrl: string;
    rating: number;
    deliveryFee: number;
    address?: string;
}
