import { Component, inject } from '@angular/core';
import { StudentService } from '../../services/student-service';

@Component({
  selector: 'app-manage-students',
  imports: [],
  templateUrl: './manage-students.html',
  styleUrl: './manage-students.css',
})
export class ManageStudents {
  studentService = inject(StudentService)
}
