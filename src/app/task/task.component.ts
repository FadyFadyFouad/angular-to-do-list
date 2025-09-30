import { Component, EventEmitter, inject, Output } from '@angular/core';
import { Task } from '../app.component';
import { Input } from '@angular/core';
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import { DatabaseService } from '../database.service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';



@Component({
  selector: 'app-task',
  standalone: true,
  imports: [FontAwesomeModule, ReactiveFormsModule],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent {
  @Input({required: true}) task!: Task;
  @Input() signedInEmail: string = '';
  facheckCircle = faCheckCircle;
  databaseService = inject(DatabaseService);
  completeTaskForm: FormGroup;

  constructor() {
    this.completeTaskForm = new FormGroup({
      completed: new FormControl(this.task?.completed)
    });
  }
  
  get title() {
    return this.task?.title;
  }

  get priority() {
    return this.task?.priority;
  }

  get completed() {
    return this.task?.completed;
  }

  completeTask(){
    this.databaseService.completeTask(this.task.title, this.signedInEmail);
    this.task.completed = true;
  }
}
