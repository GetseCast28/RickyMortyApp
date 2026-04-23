import { Component, OnInit } from '@angular/core';
// import {  getCharacters } from 'rickmortyapi'
import { RickMortyService } from './rick-morty.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { ModalInformacionComponent } from '../modal-informacion/modal-informacion.component';
@Component({
  selector: 'app-buscador',
  standalone: true,
  imports: [CommonModule,FormsModule,MatDialogModule,MatButtonModule],
  templateUrl: './buscador.component.html',
  styleUrl: './buscador.component.css'
})
export class BuscadorComponent implements OnInit{
  personajes: any[] = [];
  filtroNombre: string = '';
  paginaActual: number = 1;
  totalPaginas: number = 1;
  idsFavoritos: number[] = [];
  mostrarSoloFavoritos: boolean = false;

  constructor(
    private rmService: RickMortyService,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.idsFavoritos = this.rmService.obtieneFavs();
    this.buscar();
  }

  buscar(nuevaPagina: number = 1) {
    this.paginaActual = nuevaPagina;
    this.rmService.getCharacters(this.paginaActual,this.filtroNombre).subscribe({
      next: (res) => {
        this.personajes = res.results;
        this.totalPaginas = res.info.pages;
        console.log(this.personajes);
        this.totalPaginas = res.info.pages; // numero de paginas
      },
      error: () => {
        this.personajes = [];
        this.totalPaginas = 0;
      }
    });
  }

  abrirModalPersonaje(perosnaje: any){
    this.dialog.open(ModalInformacionComponent,{
      data: perosnaje,
      width: '320px',
      height: '450px'
    })
  }

  esFavorito(id: number): boolean {
    return this.idsFavoritos.includes(id);
  }

  toggleFav(event: Event, id: number) {
    event.stopPropagation();
    this.rmService.agregaFavorito(id);
    this.idsFavoritos = this.rmService.obtieneFavs();
  }

  modofavoritos() {
    this.mostrarSoloFavoritos = !this.mostrarSoloFavoritos;
    this.paginaActual = 1;
    this.cargarFavoritos();
  }

  cargarFavoritos() {
    if (this.mostrarSoloFavoritos) {
      const ids = this.rmService.obtieneFavs();
      if (ids.length > 0) {
        this.rmService.getMultipleCharacters(ids).subscribe(res => {
          this.personajes = Array.isArray(res) ? res : [res];
          this.totalPaginas = 1;
        });
      } else {
        this.personajes = [];
      }
    } else {
      this.buscar();
    }
  }

  actualizarFav(event: Event, id: number) {
    this.toggleFav(event, id);
    if (this.mostrarSoloFavoritos) {
      this.cargarFavoritos();
    }
  }
}
