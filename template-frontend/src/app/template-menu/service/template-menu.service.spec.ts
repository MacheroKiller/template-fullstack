/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { TemplateMenuService } from './template-menu.service';

describe('Service: TemplateMenu', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TemplateMenuService]
    });
  });

  it('should ...', inject([TemplateMenuService], (service: TemplateMenuService) => {
    expect(service).toBeTruthy();
  }));
});
