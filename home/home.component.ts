import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy,AfterViewInit{
  constructor(){}
  

  title = "This is the first component";

  user = 
   { name: 'Omar',
    department: 'ICT'
  }

  date = new Date();

  number = 200000;


  ngAfterViewInit(): void {
    console.log("home after view init");
  }
  ngOnDestroy(): void {
    console.log("home destroy");
  }
  ngOnInit(): void {
  console.log("this is first life cycle");
  }

 

}
