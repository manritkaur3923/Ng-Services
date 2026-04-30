import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  studentsList = ['mani', 'pooja', 'raju'];

  getStudents() {
    return this.studentsList;
  }

  addStudent(name: string) {
    this.studentsList = [...this.studentsList, name];
    return this.studentsList;
  }

  deleteStudent(name: string) {
    this.studentsList = this.studentsList.filter((prev) => prev !== name);
    return this.studentsList;
  }
}
