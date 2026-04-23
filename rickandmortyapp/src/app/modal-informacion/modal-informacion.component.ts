import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
@Component({
  selector: 'app-modal-informacion',
  standalone: true,
  imports: [CommonModule,MatDialogModule],
  templateUrl: './modal-informacion.component.html',
  styleUrl: './modal-informacion.component.css'
})
export class ModalInformacionComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {}
}
