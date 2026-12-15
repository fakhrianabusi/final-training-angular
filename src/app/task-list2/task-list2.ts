import { Component, signal } from '@angular/core';


@Component({
  imports: [],
  selector: 'app-task-list2',
  styleUrl: './task-list2.css',
  templateUrl: './task-list2.html',
})
export class TaskList2 {
  protected readonly tasks = signal<string[]>([]);
  protected add(text: string): void {
    const clean = text.trim();
    if (clean === '') {
      return
    }
    this.tasks.set([...this.tasks(), clean])
  }
}
