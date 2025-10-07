import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { tvGuard } from './tv.guard';

describe('tvGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
    TestBed.runInInjectionContext(() => tvGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
