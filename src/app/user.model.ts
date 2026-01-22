export interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    website: string;
    phone: string;
    avatar?: string; // <--- The error is because this line is missing!
}
