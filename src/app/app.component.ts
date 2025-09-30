import { Component, inject, Output, signal } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { HttpClientModule } from '@angular/common/http';
import { DatabaseService } from './database.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthComponent } from './auth/auth.component';
import { RouterOutlet } from '@angular/router';


export interface Task {
  title: string;
  priority: number;
  completed: boolean;
  hide: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    RouterOutlet,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  taskSignal = signal([]);
  databaseService = inject(DatabaseService);
  @Output() taskList: Task[] = [];
  tasks: any;
  signedInEmail: string = '';
  constructor() {}

  signedInUser(event: Event) {
    console.log(event);
    this.signedInEmail = event.toString();
    console.log(this.signedInEmail); 
    // this.tasks = this.databaseService
    //   .Tasks(this.signedInEmail)
    //   ?.subscribe((responseData) => {
    //     console.log(responseData);
    //     this.taskSignal.set(responseData);
    //     this.taskList = responseData;
    //     () => {};
    //     () => {};
    //   });
    this.tasks = this.databaseService.Tasks(this.signedInEmail);
    this.taskList = this.taskSignal();
    console.log(this.tasks);
    console.log(this.taskList);
    console.log(this.taskSignal());
    console.log(event);
  }
}
