import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-signal-t',
  styleUrl: './signal-t.css',
  templateUrl: './signal-t.html',
})
export class SignalT {
  protected readonly count = signal(0);

  protected plus(s: number): void {
    this.count.set((this.count()) + s);
  }

  protected inc(s1: number) {
    return s1 + 1
  }
  protected increase() {
    this.count.update(this.inc)
  }

  protected increase2() {
    this.count.update((c) => c + 1)
  }
  protected rest() {
    this.count.set(0)
  }

  protected decrease(n1: number) {
    this.count.set(Math.max(0, this.count() + n1))
  }

  protected plainCount = 0;
  protected readonly signalCount = signal(0);
  protected plainNow(): void { this.plainCount++; }
  protected plainAfterOneSecond(): void {
    setTimeout(() => { this.plainCount++; }, 5000);
  }
  protected signalAfterOneSecond(): void {
    setTimeout(() => { this.signalCount.set(this.signalCount() + 1); }, 5000);
  }
}
