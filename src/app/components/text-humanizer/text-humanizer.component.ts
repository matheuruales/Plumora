import { Component, OnInit } from '@angular/core';
import { OpenaiService } from '../../services/openai.service';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-text-humanizer',
  templateUrl: './text-humanizer.component.html',
  styleUrls: ['./text-humanizer.component.css']
})
export class TextHumanizerComponent implements OnInit {
  inputText: string = '';
  outputText: string = '';
  isLoading: boolean = false;
  statusMessage: string = 'Estado: Listo';
  statusColor: string = '#4ade80';

  constructor(
    private openaiService: OpenaiService,
    private storageService: StorageService
  ) {}

  ngOnInit(): void {
    this.updateStatus();
  }

  async humanizeText() {
    if (!this.inputText.trim()) {
      this.showAlert('Por favor ingresa texto para humanizar');
      return;
    }

    if (!this.openaiService.apiKey) {
      this.showAlert('Por favor ingresa tu API Key de OpenAI');
      return;
    }

    this.isLoading = true;
    this.statusMessage = 'Procesando...';

    try {
      this.outputText = await this.openaiService.humanizeText(this.inputText);
      this.animateSuccess();
    } catch (error) {
      console.error('Error:', error);
      this.showAlert(`Error: ${error instanceof Error ? error.message : 'Ocurrió un error'}`);
    } finally {
      this.isLoading = false;
      this.updateStatus();
    }
  }

  copyToClipboard() {
    if (!this.outputText) {
      this.showAlert('No hay texto para copiar');
      return;
    }

    navigator.clipboard.writeText(this.outputText).then(() => {
      this.showAlert('¡Texto copiado!', 'success');
    }).catch(err => {
      console.error('Error al copiar:', err);
      this.showAlert('No se pudo copiar automáticamente');
    });
  }

  updateStatus() {
    if (this.openaiService.apiKey) {
      this.statusMessage = `Conectado a ${this.openaiService.currentModel}`;
      this.statusColor = '#4ade80';
    } else {
      this.statusMessage = 'Ingresa tu API Key';
      this.statusColor = '#f87171';
    }
  }

  showAlert(message: string, type: string = 'error') {
    // Implementar un servicio de notificaciones o usar un componente dedicado
    alert(`${type.toUpperCase()}: ${message}`);
  }

  animateSuccess() {
    const parchment = document.querySelector('.result-container .parchment');
    if (parchment) {
      parchment.classList.add('success-animation');
      setTimeout(() => {
        parchment.classList.remove('success-animation');
      }, 1000);
    }
  }
}