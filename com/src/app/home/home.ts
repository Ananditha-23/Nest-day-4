import { Component } from '@angular/core';
import { Carousel } from '../carousel/carousel';
import { RouterOutlet } from '../../../node_modules/@angular/router/types/_router_module-chunk';
import { Cards } from '../cards/cards';

@Component({
  imports: [Carousel, Cards],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
