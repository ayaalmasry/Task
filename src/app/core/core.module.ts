import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from './components/header/header.component';
import { SharedModule } from '../shared/shared/shared.module';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '../../pipe/translate-pipe';
import { FormsModule } from '@angular/forms';



@NgModule({
  declarations: [FooterComponent,HeaderComponent],
  imports: [TranslatePipe,FormsModule,
    CommonModule,SharedModule,RouterLink,RouterLinkActive
  ],
  exports:[FooterComponent,HeaderComponent,TranslatePipe,FormsModule]
})
export class CoreModule { }
