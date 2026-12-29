export type Product = {
    id: number;
    name: string;
    description: string | null;
    price: number | string;
    stock_quantity: number;
    color: string | null;
    material: string | null;
    category: string | null;
    image_url?: string | null;
    image_urls?: string[];
    rating?: number;
    reviewCount?: number;
};
