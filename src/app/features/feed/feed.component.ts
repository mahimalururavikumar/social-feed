import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostCardComponent } from '../post-card/post-card.component';
import { Post } from '../../../models/post.model';
import { PostService } from '../../core/post.service';
import { CreatePostComponent } from '../create-post/create-post.component';

@Component({
  selector: 'app-feed',
  standalone: true,
  imports: [CommonModule, PostCardComponent, CreatePostComponent],
  templateUrl: './feed.component.html',
  styleUrl: './feed.component.css'
})
export class FeedComponent implements OnInit {

  posts: Post[] = [];

  constructor(private postService: PostService) {}

  ngOnInit(): void {
    this.loadPosts();
  }

  loadPosts(): void {
    this.posts = this.postService.getPosts();
  }

  onPostLiked(postId: number): void {
    this.postService.likePost(postId);
    this.loadPosts();
  }

  onPostCreated(post: Post): void {
    this.postService.addPost(post);
    this.loadPosts();
  }
}