import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  imports: [CommonModule],
  selector: 'app-built-in',
  styleUrl: './built-in.scss',
  templateUrl: './built-in.html',
})
export class BuiltIn {

  testString = "Hello! Welcome to learning Pipes.";

  testArr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  testJson = {
    name: 'sujitha',
    age: 30,
    isMarried: true
  }

  currentDate : Date = new Date();

  testDecimal = 3.1415926;

  testCurrency = 2009.35;

  testPercent = 0.025;
  
}
