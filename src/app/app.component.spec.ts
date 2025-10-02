import { TestBed, ComponentFixture } from '@angular/core/testing';
import { AppComponent, Task } from './app.component';
import { DatabaseService } from './database.service';
import { of, Observable } from 'rxjs';
import { provideHttpClient } from '@angular/common/http';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let component: AppComponent;
  let mockDatabaseService: jasmine.SpyObj<DatabaseService>;

  beforeEach(() => {
    mockDatabaseService = jasmine.createSpyObj('DatabaseService', ['Tasks']);

    TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        { provide: DatabaseService, useValue: mockDatabaseService },
        provideHttpClient(),
      ],
    });

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should set signedInEmail from event.toString() in signedInUser', () => {
    const fakeEvent = {
      toString: () => 'test@example.com'
    };

    mockDatabaseService.Tasks.and.returnValue(of([]));

    component.signedInUser(fakeEvent as Event);

    expect(component.signedInEmail).toBe('test@example.com');
  });

  it('should call databaseService.Tasks with signedInEmail after signedInUser', () => {
    const fakeEvent = {
      toString: () => 'user@test.com'
    };

    mockDatabaseService.Tasks.and.returnValue(of([]));

    component.signedInUser(fakeEvent as unknown as Event);

    expect(mockDatabaseService.Tasks).toHaveBeenCalledWith('user@test.com');
  });
});
