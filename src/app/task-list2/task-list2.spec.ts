import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskList2 } from './task-list2';

describe('TaskList2', () => {
  let component: TaskList2;
  let fixture: ComponentFixture<TaskList2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskList2],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskList2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
