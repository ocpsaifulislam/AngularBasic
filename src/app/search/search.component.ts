import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css'],
})
export class SearchComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
  changeValue: string = 'iPhone';

  // changeSearchValue(eventData: any) {
  //   console.log((<HTMLInputElement>eventData.target).value);
  //   this.changeValue = (<HTMLInputElement>eventData.target).value;
  // }
}
