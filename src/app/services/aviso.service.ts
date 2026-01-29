import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { Aviso, CategoriaAviso } from '../models/aviso';

@Injectable({
  providedIn: 'root',
})
export class AvisoService {
  private storage: Storage | null = null;
  private avisos: Aviso[] = [];
  private storageInitialized = false;

  constructor() {
    this.initStorage();
  }
  
  private async initStorage() {
    try {
      this.storage = new Storage();
      
      await this.storage.create();
      
      this.storageInitialized = true;
      await this.cargarAvisos();
      console.log('Storage inicializado correctamente');
    } catch (error) {
      console.error('Error inicializando storage:', error);
    }
  }

  private async cargarAvisos() {
    if (this.storageInitialized && this.storage) {
      const avisosGuardados = await this.storage.get('avisos');
      this.avisos = avisosGuardados || [];
    }
  }

  private async guardarAvisos() {
    if (this.storageInitialized && this.storage) {
      await this.storage.set('avisos', this.avisos);
    }
  }

  async obtenerAvisos(): Promise<Aviso[]> {
    if (!this.storageInitialized) {
      await this.initStorage();
    }
    return [...this.avisos];
  }

  async obtenerAvisoPorId(id: number): Promise<Aviso | undefined> {
    await this.cargarAvisos();
    return this.avisos.find(aviso => aviso.id === id);
  }

  async agregarAviso(aviso: Aviso): Promise<number> {
    await this.cargarAvisos();

    //generador de id
    const nuevoId = this.avisos.length > 0
      ? Math.max(...this.avisos.map(a => a.id || 0)) + 1
      : 1;

    const nuevoAviso = {
      ...aviso,
      id: nuevoId,
      fecha: new Date()
    };

    this.avisos.push(nuevoAviso);
    await this.guardarAvisos();

    return nuevoId;
  }

  async eliminarAviso(id: number): Promise<boolean> {
    await this.cargarAvisos();
    const index = this.avisos.findIndex(aviso => aviso.id === id);

    if (index !== -1) {
      this.avisos.splice(index, 1);
      await this.guardarAvisos();
      return true;
    }

    return false;
  }

  obtenerCategorias(): string[] {
    return Object.values(CategoriaAviso);
  }
}