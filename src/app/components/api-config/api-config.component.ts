import { Component, OnInit } from '@angular/core';
import { OpenaiService } from '../../services/openai.service';

@Component({
  selector: 'app-api-config',
  templateUrl: './api-config.component.html',
  styleUrls: ['./api-config.component.css']
})
export class ApiConfigComponent implements OnInit {
  apiKey: string = '';
  showApiKey: boolean = false;
  currentModel: string = 'gpt-4-turbo-preview';

  constructor(private openaiService: OpenaiService) {}

  ngOnInit(): void {
    if (this.openaiService.apiKey) {
      this.apiKey = '••••••••••••••••';
    }
    this.currentModel = this.openaiService.currentModel;
  }

  onApiKeyChange() {
    if (this.apiKey !== '••••••••••••••••') {
      this.openaiService.apiKey = this.apiKey;
    }
  }

  onModelChange() {
    this.openaiService.currentModel = this.currentModel;
  }

  toggleApiKeyVisibility() {
    this.showApiKey = !this.showApiKey;
    if (!this.showApiKey && this.openaiService.apiKey) {
      this.apiKey = '••••••••••••••••';
    } else {
      this.apiKey = this.openaiService.apiKey;
    }
  }
}