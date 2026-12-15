import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-calc',
  styleUrl: './calc.css',
  templateUrl: './calc.html',
})
export class Calc {
  protected readonly total = signal(0)

  protected add(n1: string, n2: string) {
    this.total.set(Number(n1) + Number(n2))
  }
  protected minus(n1: string, n2: string) {
    this.total.set(Number(n1) - Number(n2))
  }
  protected mul(n1: string, n2: string) {
    this.total.set(Number(n1) * Number(n2))
  }
  protected dvide(n1: string, n2: string) {
    this.total.set(Number(n1) / Number(n2))
  }

}
