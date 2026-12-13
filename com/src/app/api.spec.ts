import { TestBed } from '@angular/core/testing';
import { api } from './api';

describe('Api', () => {
  let service:api;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(api);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
