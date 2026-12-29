export type Customer = {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    admin: boolean;
    created_at: string;
};
export async function getCustomers(): Promise<Customer[]>{
    const response = await fetch("/api/users", {
        credentials: "include",
    });
    if (!response.ok) {
        throw new Error("Failed");
    }
    return response.json();
    
}
