import { User } from "./user.model";

export interface Post {
    id: number;
    author: User;
    content: string;
    createdAt: Date;
    likesCount: number;
    commentsCount: number;
}