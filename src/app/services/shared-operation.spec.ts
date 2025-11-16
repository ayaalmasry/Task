import { TestBed } from '@angular/core/testing';

import { SharedOperation } from './shared-operation';

describe('SharedOperation', () => {
  let service: SharedOperation;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SharedOperation);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
