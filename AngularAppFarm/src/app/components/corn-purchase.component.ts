import { Component } from "@angular/core";
import { CornPurchaseService } from "../services/corn-purchase.service";

@Component({
  selector: 'app-corn-purchase',
  imports: [],
  standalone: true,
  templateUrl: './corn-purchase.component.html',
  styleUrl: './corn-purchase.component.css'
})

export class CornPurchaseComponent {
  totalQuantity: number = 0;
  errorMessage: string | null = null;
  quantity:number =1;

  constructor(private cornPurchaseService: CornPurchaseService) {}

  buyCorn() {
    this.cornPurchaseService.buyCorn(this.quantity).subscribe({
      next: (response) => {
        this.totalQuantity += this.quantity; 
      },
      error: (error) => {
        this.errorMessage = error?.error?.message ||
        error?.error ;
;
        this.showErrorModal(this.errorMessage);
      }
    });
  }

  showErrorModal(errorMessage:string | null) {
    if (errorMessage) {
      alert(errorMessage);
    }
  }
}