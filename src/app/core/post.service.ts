import { Injectable } from '@angular/core';
import { Post } from '../../models/post.model';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  posts: Post[] = [
    {
      id: 1,
      author: {
        id: 1,
        name: 'Ravi Kumar',
        username: 'ravi_dev',
        avatarUrl: 'https://i.pravatar.cc/150?img=1'
      },
      content: 'Just started building my own social media feed in Angular 🚀',
      createdAt: new Date('2025-12-01T10:00:00'),
      likesCount: 12,
      commentsCount: 3
    },
    {
      id: 2,
      author: {
        id: 2,
        name: 'Jane Doe',
        username: 'jane_codes',
        avatarUrl: 'https://i.pravatar.cc/150?img=2'
      },
      content: 'Angular + TypeScript is actually fun once you get the hang of it 😄',
      createdAt: new Date('2025-12-02T15:30:00'),
      likesCount: 25,
      commentsCount: 5
    }
  ];

  getPosts(): Post[] {
    return [...this.posts];
  }

  likePost(postId: number): void {
    const post = this.posts.find(p => p.id === postId);
    if (post) {
      post.likesCount += 1;
    }
  }

  addPost(newPost: Post): void {
    this.posts.unshift(newPost);
  }

  getPostsByUser(userId: number): Post[] {
    return this.posts.filter(p => p.author.id === userId);
  }

  getUserById(userId: number) {
    return this.posts.find(p => p.author.id === userId)?.author ?? null;
  }


}
