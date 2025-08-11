import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CornPurchaseComponent } from "./components/corn-purchase.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CornPurchaseComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'AngularAppFarm';
}
