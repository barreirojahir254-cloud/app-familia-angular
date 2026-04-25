import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IntegranteService } from '../services/integrante';

declare let window: any;
declare let gapi: any;

@Component({
  selector: 'app-integrantes',
  templateUrl: './integrantes.html',
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class IntegrantesComponent implements OnInit {

  integrantes: any[] = [];
  integrante: any = {};
  user: any = { welcomeMessage: '¡Bienvenido a Mi Familia!', email: 'usuario@local' };
  isLoggedIn: boolean = true;
  showFamilyList: boolean = false;
  editingId: number | null = null;

  constructor(
    private service: IntegranteService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    // Inicializar Google Sign-In
    gapi.load('auth2', () => {
      gapi.auth2.init({
        client_id: '307422728773-71ja7tk2vir1l5mf7jght6pqgarfho65.apps.googleusercontent.com'
      });
    });

    // Función de callback para el sign-in
    window.onSignIn = (googleUser: any) => {
      console.log('Google Sign-In Success:', googleUser);
      const profile = googleUser.getBasicProfile();
      console.log('ID: ' + profile.getId());
      console.log('Name: ' + profile.getName());
      console.log('Email: ' + profile.getEmail());
    };
  }

  verFamilia() {
    this.showFamilyList = true;
    this.obtener();
  }

  obtener() {
    this.service.obtenerIntegrantes().subscribe(
      (data) => {
        this.integrantes = data;
        this.cdr.detectChanges();
      },
      (error) => {
        console.error('Error:', error);
      }
    );
  }

  // Removidos: guardar(), editar(), cancelarEdicion(), eliminar() - solo visualización
}