import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Post } from '../../../models/post.model';

@Component({
  selector: 'app-create-post',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-post.component.html',
  styleUrl: './create-post.component.css'
})
export class CreatePostComponent {

  @Output() postCreated = new EventEmitter<Post>();

  postForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.postForm = this.fb.group({
      content: ['', [Validators.required, Validators.maxLength(280)]]
    });
  }

  onSubmit(): void {
    if (this.postForm.invalid) return;

    const content = this.postForm.value.content;

    const newPost: Post = {
      id: Date.now(), // simple id generator for now
      author: {
        id: 1,
        name: 'Ravi Kumar',
        username: 'ravi_dev',
        avatarUrl: 'https://i.pravatar.cc/150?img=1'
      },
      content,
      createdAt: new Date(),
      likesCount: 0,
      commentsCount: 0
    };

    this.postCreated.emit(newPost);
    this.postForm.reset();
  }

}
