import { Component, inject, Input } from '@angular/core';
import { TaskComponent } from '../task/task.component';
import { Task } from '../app.component';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { DatabaseService } from '../database.service';
import { Router, ActivatedRoute } from '@angular/router';
import { MatFormField, MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { map, Observable, startWith } from 'rxjs';
import { AsyncPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [
    TaskComponent,
    ReactiveFormsModule,
    MatFormField,
    MatInputModule,
    FormsModule,
    MatAutocompleteModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    ReactiveFormsModule,
    AsyncPipe,
    CommonModule,
  ],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
export class ListComponent {
  @Input() tasks: Task[] | any;
  @Input() newTask: Task | any;
  signedInEmail!: string;
  newTaskForm: FormGroup = new FormGroup({
    title: new FormControl(''),
    priority: new FormControl('1'),
  });
  route = inject(ActivatedRoute);
  completedTasks: Task[] = [];
  pendingTasks: Task[] = [];
  searchPendingTasksField = new FormControl('');
  searchPendingTasksForm: FormGroup = new FormGroup({
    title: this.searchPendingTasksField,
  });

  searchCompletedTasksField = new FormControl('');
  searchCompletedTasksForm: FormGroup = new FormGroup({
    title: this.searchCompletedTasksField,
  });

  filterPendingTasksForm: FormGroup = new FormGroup({
    priority: new FormControl(0),
  });

  filterCompletedTasksForm: FormGroup = new FormGroup({
    priority: new FormControl(0),
  });

  databaseService = inject(DatabaseService);

  // Angular Material
  pendingTasksSearchControl = new FormControl('');
  options: string[] = []; //could be moved to in it in future if not working
  filteredOptions?: Observable<string[]>;
  completedTasksSearchControl = new FormControl('');
  options2: string[] = []; //could be moved to in it in future if not working
  filteredOptions2?: Observable<string[]>;
  // -------------------------------------------------------------------------------------------------

  ngOnInit(): void {
    // this.route.paramMap.subscribe(params => {
    //   this.signedInEmail = params.get('email') || '';
    // });
    this.signedInEmail = this.route.snapshot.queryParamMap.get('email') || '';
    this.databaseService
      .Tasks(this.signedInEmail)
      ?.subscribe((responseData) => {
        console.log(responseData);
        this.tasks = responseData;
        for (let task of responseData) {
          task.completed
            ? this.completedTasks.push(task)
            : this.pendingTasks.push(task);
        }
        // Angular Material
        this.options = this.pendingTasks.map((task) => task.title);
        this.filteredOptions = this.pendingTasksSearchControl.valueChanges.pipe(
          startWith(''),
          map((value) => this._filter(value || ''))
        );
        this.filteredOptions.subscribe((option) => console.log(option));
        this.options2 = this.completedTasks.map((task) => task.title);
        this.filteredOptions2 =
          this.completedTasksSearchControl.valueChanges.pipe(
            startWith(''),
            map((value) => this._filter2(value || ''))
          );
        this.filteredOptions2.subscribe((option) => console.log(option));
      });
  }

  addTask() {
    this.options.push(this.newTaskForm.controls['title'].value);

    this.databaseService.addTask(
      this.newTaskForm.controls['title'].value,
      this.newTaskForm.controls['priority'].value,
      this.signedInEmail
    );
    this.tasks.push({
      title: this.newTaskForm.controls['title'].value,
      priority: this.newTaskForm.controls['priority'].value,
      completed: false,
    });
    this.newTaskForm.controls['title'].setValue('');
  }

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();

    return this.options.filter((option) =>
      option.toLowerCase().includes(filterValue)
    );
  }

  private _filter2(value: string): string[] {
    const filterValue = value.toLowerCase();

    return this.options2.filter((option) =>
      option.toLowerCase().includes(filterValue)
    );
  }

  searchPendingTasks() {
    for (let task of this.tasks) {
      if (task.completed) continue;
      task.hide = false;
    }
    for (let task of this.tasks) {
      if (
        !task.title
          .toLowerCase()
          .includes(
            this.pendingTasksSearchControl.value?.toLocaleLowerCase()
          ) &&
        !task.completed
      ) {
        task.hide = true;
      }
    }
  }

  searchPendingTasksForTitle(title: string) {
    for (let option of this.options) {
      if (option === title) {
        return true;
      }
    }
    return false;
  }

  searchCompletedTasksForTitle(title: string) {
    for (let option of this.options2) {
      if (option === title) {
        return true;
      }
    }
    return false;
  }

  searchCompletedTasks() {
    for (let task of this.tasks) {
      if (!task.completed) continue;
      task.hide = false;
    }
    for (let task of this.tasks) {
      if (
        !task.title.toLocaleLowerCase().includes(
          this.completedTasksSearchControl?.value?.toLocaleLowerCase()
        ) &&
        task.completed
      ) {
        task.hide = true;
      }
    }
  }

  filterPendingTasks() {
    for (let task of this.tasks) {
      if (task.completed) continue;
      task.hide = false;
    }
    for (let task of this.tasks) {
      if (
        task.priority !=
          this.filterPendingTasksForm.controls['priority'].value &&
        !task.completed
      ) {
        task.hide = true;
      }
      if (
        this.filterPendingTasksForm.controls['priority'].value == 0 &&
        !task.completed
      ) {
        task.hide = false;
      }
    }
  }

  filterCompletedTasks() {
    for (let task of this.tasks) {
      if (!task.completed) continue;
      task.hide = false;
    }
    for (let task of this.tasks) {
      if (
        !(
          task.priority ==
          this.filterCompletedTasksForm.controls['priority'].value
        ) &&
        task.completed
      ) {
        task.hide = true;
      }
      if (
        this.filterCompletedTasksForm.controls['priority'].value == 0 &&
        task.completed
      ) {
        task.hide = false;
      }
    }
  }
}
