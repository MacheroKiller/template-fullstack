import { Routes, RouterModule } from '@angular/router';
import { TemplateMenuComponent } from './template-menu.component';
import { ECommerceComponent } from './page/e-commerce/e-commerce.component';

export default [
  {
    path: '',
    component: TemplateMenuComponent,
  },
  {
    path: 'e-commerce',
    data: { childOf: ['template-menu'] },
    component: ECommerceComponent,
  },
];

//export const TemplateMenuRoutes = RouterModule.forChild(routes);
