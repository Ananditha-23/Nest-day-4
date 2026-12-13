import { ChangeDetectorRef, Component } from '@angular/core';
import { api } from '../api';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-single',
  styleUrl: './single.css',
  templateUrl: './single.html',
})
export class Single {
  produts:any;
  id:any;
  constructor(private api_service: api ,private cdr:ChangeDetectorRef,private ar:ActivatedRoute){}
  ngOnInit(){
    this.id=this.ar.snapshot.params['id']
    this.api_service.getProductsId(this.id).subscribe((res:any)=>{
      this.produts =res;
      this.cdr.detectChanges()
    });
  }
}
