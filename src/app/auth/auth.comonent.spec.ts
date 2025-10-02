import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuthComponent } from './auth.component';
import { AuthService } from '../auth.service';
import { of } from 'rxjs';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { By } from '@angular/platform-browser';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

describe('AuthComponent', () => {
  let component: AuthComponent;
  let fixture: ComponentFixture<AuthComponent>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    const authSpy = jasmine.createSpyObj('AuthService', ['signIn', 'signUp']);
    const rSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [
        AuthComponent,
        ReactiveFormsModule,
        FormsModule,
        MatFormFieldModule,
        MatInputModule,
        NoopAnimationsModule
      ],
      providers: [
        { provide: AuthService, useValue: authSpy },
        { provide: Router, useValue: rSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AuthComponent);
    component = fixture.componentInstance;
    authServiceSpy = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with empty email and password', () => {
    expect(component.authForm.value.email).toEqual('');
    expect(component.authForm.value.password).toEqual('');

  });

  it('should switch between login and signup modes', () => {
    expect(component.isLoginMode).toBeTrue();
    component.onSwitchMode();
    expect(component.isLoginMode).toBeFalse();
    component.onSwitchMode();
    expect(component.isLoginMode).toBeTrue();
  });

  it('should not call authService if form is invalid', () => {
    component.authForm.value.email = '';
    component.authForm.value.password = '';
    component.onSubmit();
    expect(authServiceSpy.signIn).not.toHaveBeenCalled();
    expect(authServiceSpy.signUp).not.toHaveBeenCalled();
  });

  it('should call signIn and navigate when form is valid and in login mode', () => {
    const email = 'test@example.com';
    const password = '123456';
    component.authForm.setValue({ email, password });
    authServiceSpy.signIn.and.returnValue(of({ token: 'abc123' }));
    spyOn(component.signedInUser, 'emit');

    component.onSubmit();

    expect(authServiceSpy.signIn).toHaveBeenCalledWith(email, password);
    expect(routerSpy.navigate).toHaveBeenCalledWith(['list'], { queryParams: { email } });
  });

  it('should call signUp when form is valid and in signup mode', () => {
    const email = 'newuser@example.com';
    const password = '123456';
    component.onSwitchMode();
    component.authForm.setValue({ email, password });
    authServiceSpy.signUp.and.returnValue(of({ success: true }));

    component.onSubmit();

    expect(authServiceSpy.signUp).toHaveBeenCalledWith(email, password);
    expect(authServiceSpy.signIn).not.toHaveBeenCalled();
    expect(routerSpy.navigate).not.toHaveBeenCalled();
  });

  it('should render correct button text based on mode', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    let submitBtn = compiled.querySelector('#submitButton');
    let switchBtn = compiled.querySelector('#switchButton');

    expect(submitBtn?.textContent).toContain('Sign-In');
    expect(switchBtn?.textContent).toContain('Sign-Up Instead');

    component.onSwitchMode();
    fixture.detectChanges();

    submitBtn = compiled.querySelector('#submitButton');
    switchBtn = compiled.querySelector('#switchButton');

    expect(submitBtn?.textContent).toContain('Sign-Up');
    expect(switchBtn?.textContent).toContain('Sign-In Instead');
  });
});
