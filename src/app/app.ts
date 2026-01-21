import { Component, OnInit, signal } from '@angular/core';
import { Calculator } from './calculator';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('PruebasUnitarias');

  ngOnInit(): void {
    /*
    const calculator = new Calculator();
    const result = calculator.multiply(3, 3);
    console.log(result === 9);
    console.log(result !== 6);
  


  let result2 = calculator.divide(6, 2);
  console.log(result2 === 3);
  console.log(result2 !==6);

  let result3 = calculator.divide(10, 0);
  console.log(result3 === null);
  }
}
*/

  }
}
