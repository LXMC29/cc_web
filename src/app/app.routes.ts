import { Routes } from '@angular/router';
import { InfoCcComponent } from './view/info-cc/info-cc.component';
import { WeddingOneComponent } from './view/wedding/wedding-one/wedding-one.component';
import { WeddingTwoComponent } from './view/wedding/wedding-two/wedding-two.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: InfoCcComponent },
  {
    path: 'details',
    children: [
      // Link cũ: chuyển về trang chủ
      { path: 'info-cc', redirectTo: '/', pathMatch: 'full' },
      { path: 'wedding-one', component: WeddingOneComponent },
      { path: 'wedding-two', component: WeddingTwoComponent },
    ],
  },
];
