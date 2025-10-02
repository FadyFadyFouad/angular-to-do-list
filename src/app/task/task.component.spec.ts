import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskComponent } from './task.component';
import { ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Task } from '../app.component';
import { DatabaseService } from '../database.service';
import { By } from '@angular/platform-browser';

describe('TaskComponent', () => {
  let component: TaskComponent;
  let fixture: ComponentFixture<TaskComponent>;
  let mockDatabaseService: jasmine.SpyObj<DatabaseService>;

  const mockTask: Task = {
    title: 'Test Task',
    priority: 1,
    completed: false,
    hide: false
  };

  beforeEach(async () => {
    mockDatabaseService = jasmine.createSpyObj('DatabaseService', ['completeTask']);

    await TestBed.configureTestingModule({
      imports: [TaskComponent, FontAwesomeModule, ReactiveFormsModule],
      providers: [
        { provide: DatabaseService, useValue: mockDatabaseService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskComponent);
    component = fixture.componentInstance;
    component.task = { ...mockTask };
    component.signedInEmail = 'user@example.com';
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should show task title', () => {
    const text = fixture.nativeElement.querySelector('li').textContent;
    expect(text).toContain('Test Task');
  });

  it('should call completeTask and mark task as completed', () => {
    component.completeTask();

    expect(mockDatabaseService.completeTask).toHaveBeenCalledWith('Test Task', 'user@example.com');
    expect(component.task.completed).toBeTrue();
  });

  it('should display the submit button only if task is not completed', () => {
    let button = fixture.debugElement.query(By.css('button'));
    expect(button).toBeTruthy();

    component.task.completed = true;
    fixture.detectChanges();

    button = fixture.debugElement.query(By.css('button'));
    expect(button).toBeFalsy();
  });
});
