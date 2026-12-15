import { Component, signal } from '@angular/core';
import { Greeting } from './greeting/greeting';
import { Footer } from './footer/footer';
import { SignalT } from './signal-t/signal-t';
import { TaskList } from './task-list/task-list';
import { TaskList2 } from './task-list2/task-list2';
import { Calc } from './calc/calc';




@Component({
  imports: [Greeting, Footer, SignalT, TaskList, TaskList2, Calc],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('final-training');
  protected readonly shopName = signal("fakhri shop")
  protected readonly owner = "fakhri anabusi"
}

