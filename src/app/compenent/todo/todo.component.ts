import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { TodoService } from '../../services/todo.service';
import { CommonModule, NgForOf } from '@angular/common';
import { task } from '../../modal/task.modal';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [FormsModule, CommonModule, NgForOf, ReactiveFormsModule],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.css'
})
export class TodoComponent implements OnInit {
  taskmodal: task = new task();
  formValue: FormGroup;
  imageUrl = "";
  newtask: string = '';
  searchTerm: string = '';
  filteredtaskData: any[] = [];
  totaltask: number = 0;
  currentPage: number = 1;
  task: task = new task();
  taskData: task[] = [];
  currentMaxId: number = 0;
  constructor(public todoService: TodoService, private formBuilder: FormBuilder) {
    this.formValue = this.formBuilder.group({
      task: [''],
      complete: [false]
    });
  }

  ngOnInit(): void {
    this.imageUrl = this.todoService.imageUrl;
    this.loadTasks();
  }

  loadTasks() {
    this.todoService.gettask().subscribe(res => {
      this.taskData = res;
      this.filteredtaskData = res;
      this.totaltask = res.length;
      this.currentMaxId = this.taskData.length > 0 ? Number(this.taskData[this.taskData.length - 1].id) : 0;
    });
  }

  removetask(id: string | undefined) {
    if (id) {
      Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!'
      }).then((result) => {
        if (result.isConfirmed) {
          this.todoService.deleteTask(id).subscribe(() => {
            this.loadTasks();
            Swal.fire(
              'Deleted!',
              'Your task has been deleted.',
              'success'
            )
          });
        }
      })
    }
  }

  addtask() {
    if (this.newtask.trim()) {
      const newTaskObj: task = { id: String(this.currentMaxId + 1), task: this.newtask, complete: false };
      this.todoService.posttask(newTaskObj).subscribe(() => {
        this.newtask = '';
        this.loadTasks();
        Swal.fire({
          position: 'top-end',
          icon: 'success',
          title: 'Task added successfully',
          showConfirmButton: false,
          timer: 1500
        });
      });
    }
  }

  toggleTask(task: any) {
    task.complete = !task.complete;
    this.todoService.updateTask(task.id, task).subscribe(res => {
      this.loadTasks();
    });
  }

  filtertask() {
    const term = this.searchTerm.toLowerCase();
    this.filteredtaskData = this.taskData.filter((task: any) => {
      return (
        task.task.toLowerCase().includes(term)
      );
    });
    this.totaltask = this.filteredtaskData.length;
    this.currentPage = 1;
  }
  onEdit(task: any) {
    this.taskmodal.id = task.id;

    this.formValue.controls['task'].setValue(task.task);
    this.formValue.controls['complete'].setValue(task.complete);
    this.taskmodal.task = task.task;
    this.taskmodal.complete = task.complete;
  }
  updateProduitDetails() {
    this.taskmodal.task = this.formValue.value.task;
    this.taskmodal.complete = this.formValue.value.complete;
    this.todoService.updateTask(this.taskmodal.id, this.taskmodal).subscribe(() => {
      this.loadTasks();
      Swal.fire({
        icon: 'success',
        title: 'Task updated!',
        timer: 1500,
        showConfirmButton: false
      });
    });
  }
}
