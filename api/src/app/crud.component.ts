import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from './api';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-crud',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './crud.component.html',
  styleUrls: ['./crud.component.css']
})
export class CrudComponent implements OnInit {
  pubs: any[] = [];
  pubForm: FormGroup;
  isEditing = false;
  currentPubId: string | null = null;

  constructor(private apiService: ApiService, private fb: FormBuilder) {
    this.pubForm = this.fb.group({
      title: ['', Validators.required],
      body: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.getPubs();
  }

  // Leer (Read): Obtiene todos los pubs
  getPubs(): void {
    this.apiService.getPubs().subscribe(data => {
      this.pubs = data;
    });
  }

  // Crear (Create) y Actualizar (Update): Envía el formulario
  onSubmit(): void {
    if (this.pubForm.valid) {
      if (this.isEditing && this.currentPubId !== null) {
        // Actualizar pub
        this.apiService.updatePub(this.currentPubId, this.pubForm.value).subscribe(() => {
          this.getPubs();
          this.resetForm();
        });
      } else {
        // Crear nuevo pub
        this.apiService.createPub(this.pubForm.value).subscribe(() => {
          this.getPubs();
          this.resetForm();
        });
      }
    }
  }

  // Editar (Edit): Prepara el formulario para la edición
  editPub(pub: any): void {
    this.isEditing = true;
    this.currentPubId = pub.id;
    this.pubForm.patchValue(pub); // Llena el formulario con los datos del pub
  }

  // Borrar (Delete): Elimina un pub
  deletePub(id: string): void {
    this.apiService.deletePub(id).subscribe(() => {
      this.getPubs();
    });
  }

  // Resetea el formulario después de cada operación
  resetForm(): void {
    this.isEditing = false;
    this.currentPubId = null;
    this.pubForm.reset();
  }
}