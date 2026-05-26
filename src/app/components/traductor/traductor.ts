import { Component } from '@angular/core';
import { TraductorService } from '../../servicios/traductor';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-traductor',
  imports: [CommonModule, FormsModule],
  templateUrl: './traductor.html',
  styleUrl: './traductor.css',
})
export class Traductor {

  source: string = "";
  target: string = "";
  text: string = "";
  result: string = "";
  
  lenguajes: Array<any> = [];

  constructor(private traductorService: TraductorService) {

  }

  obtenerLenguajes() {
    this.traductorService.getLanguages().subscribe(
      (result:any) => {
        //console.log(result);
        this.lenguajes = result;
      },
      (error:any) => {
        console.log(error);
      }
    );
  }


  traducir() {
    this.traductorService.translate(this.source, this.target, this.text).subscribe(
      (result:any) => {
        this.result = result.trans;
      },
      (error:any) => {
        console.log(error);
      }
    );
  }
}
