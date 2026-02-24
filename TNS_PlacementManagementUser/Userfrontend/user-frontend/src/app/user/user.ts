import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { UserService } from '../user.service';
import { User } from './user.model';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class UserComponent implements OnInit {

  userForm!: FormGroup;
  users: User[] = [];
  editingUserId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    

    // ✅ Initialize form FIRST
    this.userForm = this.fb.group({
      
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      role: ['', Validators.required],
      department: [''],
      year: ['']
    });

    console.log('Form initialized');
    this.loadUsers();
   
  }

  loadUsers(): void {
  this.userService.getUsers().subscribe({
    next: data => {
      console.log('Fetched users:', data);
      this.users = data;
    },
    error: err => {
      console.error('Fetch failed', err);
    }
  });
}


  onSubmit(): void {
    console.log('Save button clicked');

    if (this.userForm.invalid) {
      console.log('Form INVALID', this.userForm.value);
      return;
    }

    console.log('Form VALID, sending to backend', this.userForm.value);

    if (this.editingUserId) {

      const updatedUser: User = {
        id: this.editingUserId,
        ...this.userForm.value
      };

      this.userService.updateUser(updatedUser).subscribe({
        next: () => {
          console.log('User updated');
          this.loadUsers();
          this.resetForm();
          alert('User updated successfully');
        },
        error: err => {
          console.error('Update failed', err);
        }
      });

    } else {

      this.userService.saveUser(this.userForm.value).subscribe({
        next: () => {
          console.log('User saved');
          this.loadUsers();
          this.resetForm();
          alert('User saved successfully');
        },
        error: err => {
          console.error('Save failed', err);
        }
      });
    }
  }

  editUser(user: User): void {
    console.log('Edit clicked', user);

    this.editingUserId = user.id!;

    this.userForm.patchValue({
      name: user.name,
      email: user.email,
      password: user.password,
      role: user.role,
      department: user.department,
      year: user.year
    });
  }

  resetForm(): void {
    this.userForm.reset();
    this.editingUserId = null;
  }

  deleteUser(id: number): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => {
          console.log('User deleted');
          this.loadUsers();
          alert('User deleted successfully');
        },
        error: err => {
          console.error('Delete failed', err);
        }
      });
    }
  }
}
