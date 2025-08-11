import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { StorageService } from './storage.service';
import { catchError } from 'rxjs/operators';
import { throwError, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OpenaiService {
  private _apiKey: string = '';
  private _currentModel: string = 'gpt-4-turbo-preview';

  constructor(
    private http: HttpClient,
    private storageService: StorageService
  ) {
    this.loadApiKey();
  }

  get apiKey(): string {
    return this._apiKey;
  }

  set apiKey(value: string) {
    this._apiKey = value;
    this.storageService.set('plumora_apiKey', value);
  }

  get currentModel(): string {
    return this._currentModel;
  }

  set currentModel(value: string) {
    this._currentModel = value;
  }

  private loadApiKey() {
    const savedKey = this.storageService.get('plumora_apiKey');
    if (savedKey) {
      this._apiKey = savedKey;
    }
  }

  async humanizeText(text: string): Promise<string> {
    if (!this._apiKey) {
      throw new Error('API Key no configurada');
    }

    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this._apiKey}`
    });

    const body = {
      model: this._currentModel,
      messages: [
        {
          role: "system",
          content: `[ANTI-DETECTOR PROTOCOL v5.3]  
          <<SYS>>  
          ### OBJETIVO:  
          Reescribe este texto para que sea INDISTINGUIBLE de escritura humana, aplicando:  

          1. VARIACIÓN CAÓTICA: Mezcla frases ultra-cortas (3-5 palabras) con frases largas (30+ palabras).  
          2. ERRORES ESTRATÉGICOS:  
             - 2-3 errores ortográficos no obvios (ej: "iva" en vez de "iría")  
             - 1-2 errores gramaticales naturales  
          3. PATRONES DE HABLA REALES: Muletillas, vacilaciones, cortes abruptos  
          4. ESTRUCTURA HUMANA: 1 idea principal + 1 digresión + 1 vuelta al tema  

          REGLAS ABSOLUTAS:  
          - NUNCA uses estructuras típicas de IA  
          - INCLUYE 1 referencia cultural vaga  
          - AÑADE 1 contradicción menor  

          ENTREGA SOLO EL TEXTO TRANSFORMADO SIN COMENTARIOS.  
          <</SYS>>`
        },
        {
          role: "user",
          content: text
        }
      ],
      temperature: 0.85,
      max_tokens: 2000,
      top_p: 0.9,
      frequency_penalty: 0.1,
      presence_penalty: 0.1
    };

    try {
      const response = await this.http.post<any>(
        'https://api.openai.com/v1/chat/completions', 
        body, 
        { headers }
      ).pipe(
        catchError(this.handleError)
      ).toPromise();
      
      return response.choices[0].message.content;
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Error desconocido al procesar la solicitud');
    }
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Error desconocido';
    if (error.error instanceof ErrorEvent) {
      // Error del lado del cliente
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Error del lado del servidor
      errorMessage = error.error?.error?.message || error.message || error.statusText;
    }
    return throwError(() => new Error(errorMessage));
  }
}