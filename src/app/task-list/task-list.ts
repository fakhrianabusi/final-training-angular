import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-task-list',
  styleUrl: './task-list.css',
  templateUrl: './task-list.html',
})
export class TaskList {
  protected readonly name = signal("guset");
  protected setName(value: string): void {
    this.name.set(value)
  }
}
