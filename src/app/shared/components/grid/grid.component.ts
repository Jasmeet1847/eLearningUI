import { Component, Input, OnInit } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, ModuleRegistry } from 'ag-grid-community';
import { ClientSideRowModelModule } from '@ag-grid-community/client-side-row-model'; // Import ClientSideRowModelModule

@Component({
  selector: 'app-grid',
  standalone: true,
  imports: [AgGridAngular], // Import AgGridAngular for standalone
  templateUrl: './grid.component.html',
  styleUrls: ['./grid.component.css'], // Ensure styleUrls are correct
})
export class GridComponent implements OnInit {
  columnDefs: ColDef[] = [
    { headerName: 'Make', field: 'make' },
    { headerName: 'Model', field: 'model' },
    { headerName: 'Price', field: 'price' },
  ];

  // Static rows data
  rowData: any[] = [
    { make: 'Toyota', model: 'Celica', price: 35000 },
    { make: 'Ford', model: 'Mondeo', price: 32000 },
    { make: 'Porsche', model: 'Boxster', price: 72000 },
  ];

  ngOnInit(): void {

    console.log(this.columnDefs, this.rowData);
  }
}
