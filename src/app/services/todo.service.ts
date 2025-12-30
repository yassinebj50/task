import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';

export interface Task {
  id?: string;
  task: string;
  complete: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private apiUrl = 'http://localhost:3000/tasks';
  imageUrl = "https://media.istockphoto.com/id/1169820048/vector/task-complete-job-done-work-complete-icon.jpg?s=612x612&w=0&k=20&c=4GdibbM3w8wEmBGQnt7U6k4ZxppCOjUUQ8bpveYCDYE=";
  tasklist: any;


  constructor(private http: HttpClient) { }
  posttask(data: any) {
    return this.http.post<any>(this.apiUrl, data)
      .pipe(map((res: any) => {
        return res;
      }))
  }
  gettask() {
    return this.http.get<any>(this.apiUrl)
      .pipe(map((res: any) => {
        return res;
      }))
  }
  getALLtask() {
    return this.http.get<any>(this.apiUrl).pipe(map(res => <any>res));
  }
  deleteTask(id: string) {
    return this.http.delete<any>(this.apiUrl + "/" + id)
      .pipe(map((res: any) => {
        return res;
      }));
  }
  updateTask(id: string, data: any) {
    return this.http.put<any>(this.apiUrl + "/" + id, data)
      .pipe(map((res: any) => {
        return res;
      }))
  }

}
