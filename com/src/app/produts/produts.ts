import { ChangeDetectorRef, Component } from '@angular/core';
import { api } from '../api';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-products',
  styleUrl: './produts.html',
  templateUrl: './produts.html',
})
export class Products {
  card: any[] = [];
  constructor(private api_service:api, private cdr: ChangeDetectorRef){}
    ngOnInit(){
      this.api_service.getProducts().subscribe((res:any)=>{
        this.card=res;
        this.cdr.detectChanges();
      
      })
    }
}
