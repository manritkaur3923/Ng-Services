import { Component, inject } from '@angular/core';
import { StudentService } from '../../services/student-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-student',
  imports: [FormsModule],
  templateUrl: './add-student.html',
  styleUrl: './add-student.css',
})
export class AddStudent {
  name = ''
  studentService = inject(StudentService)
}
