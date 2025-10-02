import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListComponent } from './list.component';
import { DatabaseService } from '../database.service';
import { of } from 'rxjs';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { TaskComponent } from '../task/task.component';
import { ActivatedRoute } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';

describe('ListComponent', () => {
  let component: ListComponent;
  let fixture: ComponentFixture<ListComponent>;
  let mockDatabaseService: jasmine.SpyObj<DatabaseService>;

  beforeEach(async () => {
    mockDatabaseService = jasmine.createSpyObj('DatabaseService', ['Tasks', 'addTask']);

    await TestBed.configureTestingModule({
      imports: [ListComponent],
      providers: [
        { provide: DatabaseService, useValue: mockDatabaseService },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              queryParamMap: {
                get: (key: string) => 'test@example.com',
              },
            },
          },
        },
        provideAnimations(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should add a task and call databaseService.addTask()', () => {
    component.signedInEmail = 'test@example.com';
    component.tasks = [];
    component.newTaskForm.controls['title'].setValue('New Task');
    component.newTaskForm.controls['priority'].setValue(1);

    mockDatabaseService.addTask.and.stub();

    component.addTask();

    expect(mockDatabaseService.addTask).toHaveBeenCalledWith(
      'New Task',
      1,
      'test@example.com'
    );

    expect(component.tasks.length).toBe(1);
    expect(component.tasks[0].title).toBe('New Task');
    expect(component.newTaskForm.controls['title'].value).toBe('');
  });

  it('should hide non-matching pending tasks on search', () => {
    component.tasks = [
      { title: 'Buy milk', completed: false, hide: false },
      { title: 'Read book', completed: false, hide: false },
    ];

    component.pendingTasksSearchControl.setValue('milk');
    component.searchPendingTasks();

    expect(component.tasks[0].hide).toBeFalse();
    expect(component.tasks[1].hide).toBeTrue();
  });

  it('should hide completed tasks not matching filter', () => {
    component.tasks = [
      { title: 'Finish project', completed: true, priority: '1', hide: false },
      { title: 'Clean house', completed: true, priority: '2', hide: false },
    ];

    component.filterCompletedTasksForm.controls['priority'].setValue('1');
    component.filterCompletedTasks();

    expect(component.tasks[0].hide).toBeFalse();
    expect(component.tasks[1].hide).toBeTrue();
  });
});
