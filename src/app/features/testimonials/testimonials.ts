import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-testimonials',
  imports: [],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class Testimonials {
  @Input() tesimonialsTitle: string = '';
  itemList:any[] = [
    {
      img: 'images/testimonials/team-1.png',
      text: `I've been using this product for a month now and it has exceeded all my expectations. 
        The quality is outstanding and the customer service was exceptional. 
        Highly recommended`,
    },
    {
      img: 'images/testimonials/team-2.png',
      text: `I've been using this product for a month now and it has exceeded all my expectations. 
        The quality is outstanding and the customer service was exceptional. 
        Highly recommended`,
    },
    {
      img: 'images/testimonials/team-3.png',
      text: `I've been using this product for a month now and it has exceeded all my expectations. 
        The quality is outstanding and the customer service was exceptional. 
        Highly recommended`,
    },
  ];
}
