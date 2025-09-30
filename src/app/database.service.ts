import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map, tap } from 'rxjs';
import { Task } from './app.component';


@Injectable({
  providedIn: 'root',
})
export class DatabaseService {
  apiKey= 'AIzaSyBPOEsyUu69SkXT307kyuiCOJZNZtRnN0U';
  private http? : HttpClient;
  private readonly BASE_URL: string = "https://firestore.googleapis.com/v1"
  private readonly COLLECTION_PATH: string = `projects/sumerge-task-4/databases/(default)/documents/Users`
  tasks : {title: string, priority: number, completed: boolean}[] = [];

  constructor() {
    this.http = inject(HttpClient);
  }

  Tasks(email: string) {
    return this.http?.get<any>(
      this.BASE_URL + '/' + this.COLLECTION_PATH + '/' + email + '/Tasks').pipe(map((res: any) => res.documents.map((doc: any) => ({
        title: doc.fields.Title.stringValue,
        priority: Number(doc.fields.Priority.integerValue),
        completed: Boolean(doc.fields.Completed.booleanValue)
      } as Task)
      )
      ));
    // return this.http?.get<any>(
    //   this.BASE_URL + '/' + this.COLLECTION_PATH + '/' + email + '/Tasks').toPromise().then(res => {
    //     return res.documents.map((doc: any) => ({
    //       title: doc.fields.Title.stringValue,
    //       priority: Number(doc.fields.Priority.integerValue),
    //       completed: Boolean(doc.fields.Completed.booleanValue)
    //     } as Task));
    //   });
  }
  addTask(title: string, priority: number, email: string) {
    const newTask = {title: title, priority: priority, completed: false};
    return this.http?.post(
      this.BASE_URL + '/' + this.COLLECTION_PATH + '/' + email + '/Tasks' + '?documentId=' + title, {
        fields: {
          Title: {stringValue: title},
          Priority: {integerValue: priority},
          Completed: {booleanValue: false}
        }
      }).subscribe(
        {
          next: data => {
            console.log("POST Request is successful ", data);
          },
          error: error => {
            console.error('Error occurred while making POST request:', error);
          }
        }
      );
  }

  completeTask(title: string, email: string) {
    return this.http?.patch(
      this.BASE_URL + '/' + this.COLLECTION_PATH + '/' + email + '/Tasks' + '/' + title + '?updateMask.fieldPaths=Completed', {
        fields: {
          Completed: {booleanValue: true}
        }
      }).subscribe(
        {
          next: data => {
            console.log("PATCH Request is successful ", data);
          },
          error: error => {
            console.error('Error occurred while making PATCH request:', error);
          }
        }
      );
  }
}
