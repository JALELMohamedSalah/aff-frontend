import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Vendor } from '../../models/vendor.model';
import { VendorService } from '../../services/vendor.service';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-vendor-create',
  imports: [FormsModule],
   providers: [],
  templateUrl: './vendor-create.html',
  styleUrl: './vendor-create.css',
})
export class VendorCreate {

  vendor: Vendor = {
      name:'',
      country:'',
      location:''
  }


  constructor(private vendorService: VendorService){}

  onSubmit(): void{
    this.vendorService.createVendor(this.vendor).subscribe({
      next:(createdVendor) => {
        console.log('Vendor Created:', createdVendor);
        alert('vendor created successfully!');
        this.vendor = {name:'', country:'', location:''};
      },
      error:(err) => {
        console.error('Error creating a new vendor:', err);
        alert('failed to create vendor');
      }
    });
  }



}

ng generate component vendor-list
ng generate component vendor-create
ng generate component vendor-edit
ng generate component vendor-details

//route.ts

 import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VendorListComponent } from './vendor-list/vendor-list.component';
import { VendorCreateComponent } from './vendor-create/vendor-create.component';
import { VendorEditComponent } from './vendor-edit/vendor-edit.component';
import { VendorDetailsComponent } from './vendor-details/vendor-details.component';

const routes: Routes = [
  { path: '', redirectTo: '/vendors', pathMatch: 'full' },
  { path: 'vendors', component: VendorListComponent },
  { path: 'vendors/add', component: VendorCreateComponent },
  { path: 'vendors/:id/edit', component: VendorEditComponent },
  { path: 'vendors/:id', component: VendorDetailsComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }



//vendor list
import { Component, OnInit } from '@angular/core';
import { VendorService, Vendor } from '../services/vendor.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-vendor-list',
  templateUrl: './vendor-list.component.html'
})
export class VendorListComponent implements OnInit {
  vendors: Vendor[] = [];

  constructor(private vendorService: VendorService, private router: Router) {}

  ngOnInit(): void {
    this.loadVendors();
  }

  loadVendors(): void {
    this.vendorService.getAllVendors().subscribe({
      next: data => this.vendors = data,
      error: err => console.error('Error fetching vendors:', err)
    });
  }

  deleteVendor(id: number): void {
    if (confirm('Are you sure you want to delete this vendor?')) {
      this.vendorService.deleteVendor(id).subscribe(() => this.loadVendors());
    }
  }

  editVendor(id: number): void {
    this.router.navigate(['/vendors', id, 'edit']);
  }

  addVendor(): void {
    this.router.navigate(['/vendors/add']);
  }
}


//vendors list
<h2>Vendors</h2>
<button (click)="addVendor()">Add Vendor</button>

<table border="1" width="100%">
  <thead>
    <tr>
      <th>Name</th><th>Email</th><th>Phone</th><th>Address</th><th>Actions</th>
    </tr>
  </thead>
  <tbody>
    <tr *ngFor="let v of vendors">
      <td>{{v.name}}</td>
      <td>{{v.email}}</td>
      <td>{{v.phone}}</td>
      <td>{{v.address}}</td>
      <td>
        <button (click)="editVendor(v.id!)">Edit</button>
        <button (click)="deleteVendor(v.id!)">Delete</button>
      </td>
    </tr>
  </tbody>
</table>


// create
import { Component } from '@angular/core';
import { VendorService, Vendor } from '../services/vendor.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-vendor-create',
  templateUrl: './vendor-create.component.html'
})
export class VendorCreateComponent {
  vendor: Vendor = { name: '', email: '', phone: '', address: '' };

  constructor(private vendorService: VendorService, private router: Router) {}

  saveVendor(): void {
    this.vendorService.createVendor(this.vendor).subscribe({
      next: () => this.router.navigate(['/vendors']),
      error: err => console.error('Error creating vendor:', err)
    });
  }
}


//vendor edit ts 

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { VendorService, Vendor } from '../services/vendor.service';

@Component({
  selector: 'app-vendor-edit',
  templateUrl: './vendor-edit.component.html'
})
export class VendorEditComponent implements OnInit {
  vendor: Vendor = { name: '', email: '', phone: '', address: '' };
  id!: number;

  constructor(
    private route: ActivatedRoute,
    private vendorService: VendorService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = +this.route.snapshot.params['id'];
    this.vendorService.getVendorById(this.id).subscribe(v => this.vendor = v);
  }

  updateVendor(): void {
    this.vendorService.updateVendor(this.id, this.vendor).subscribe({
      next: () => this.router.navigate(['/vendors']),
      error: err => console.error('Error updating vendor:', err)
    });
  }
}


//vendor create html

<div class="container mt-4">
  <h2 class="mb-3">Add New Vendor</h2>

  <form (ngSubmit)="saveVendor()" #vendorForm="ngForm" novalidate class="p-3 border rounded shadow-sm bg-light">
    <!-- Name -->
    <div class="mb-3">
      <label for="name" class="form-label">Name:</label>
      <input
        id="name"
        name="name"
        [(ngModel)]="vendor.name"
        class="form-control"
        required
        #name="ngModel"
      />
      <div *ngIf="name.invalid && name.touched" class="text-danger small">
        Name is required.
      </div>
    </div>

    <!-- Email -->
    <div class="mb-3">
      <label for="email" class="form-label">Email:</label>
      <input
        id="email"
        name="email"
        type="email"
        [(ngModel)]="vendor.email"
        class="form-control"
        required
        email
        #email="ngModel"
      />
      <div *ngIf="email.invalid && email.touched" class="text-danger small">
        Please enter a valid email.
      </div>
    </div>

    <!-- Phone -->
    <div class="mb-3">
      <label for="phone" class="form-label">Phone:</label>
      <input
        id="phone"
        name="phone"
        [(ngModel)]="vendor.phone"
        class="form-control"
        required
        pattern="^[0-9+\-\s]*$"
        #phone="ngModel"
      />
      <div *ngIf="phone.invalid && phone.touched" class="text-danger small">
        Enter a valid phone number.
      </div>
    </div>

    <!-- Address -->
    <div class="mb-3">
      <label for="address" class="form-label">Address:</label>
      <textarea
        id="address"
        name="address"
        [(ngModel)]="vendor.address"
        class="form-control"
        required
        rows="3"
        #address="ngModel"
      ></textarea>
      <div *ngIf="address.invalid && address.touched" class="text-danger small">
        Address is required.
      </div>
    </div>

    <!-- Buttons -->
    <div class="d-flex justify-content-between">
      <button
        type="submit"
        class="btn btn-primary"
        [disabled]="vendorForm.invalid"
      >
        Save Vendor
      </button>

      <button type="button" class="btn btn-secondary" routerLink="/vendors">
        Cancel
      </button>
    </div>
  </form>
</div>


// vendor edit html 

<div class="container mt-4">
  <h2 class="mb-3">Edit Vendor</h2>

  <form (ngSubmit)="updateVendor()" #vendorForm="ngForm" novalidate class="p-3 border rounded shadow-sm bg-light">
    <!-- Name -->
    <div class="mb-3">
      <label for="name" class="form-label">Name:</label>
      <input
        id="name"
        name="name"
        [(ngModel)]="vendor.name"
        class="form-control"
        required
        #name="ngModel"
      />
      <div *ngIf="name.invalid && name.touched" class="text-danger small">
        Name is required.
      </div>
    </div>

    <!-- Email -->
    <div class="mb-3">
      <label for="email" class="form-label">Email:</label>
      <input
        id="email"
        name="email"
        type="email"
        [(ngModel)]="vendor.email"
        class="form-control"
        required
        email
        #email="ngModel"
      />
      <div *ngIf="email.invalid && email.touched" class="text-danger small">
        Please enter a valid email.
      </div>
    </div>

    <!-- Phone -->
    <div class="mb-3">
      <label for="phone" class="form-label">Phone:</label>
      <input
        id="phone"
        name="phone"
        [(ngModel)]="vendor.phone"
        class="form-control"
        required
        pattern="^[0-9+\-\s]*$"
        #phone="ngModel"
      />
      <div *ngIf="phone.invalid && phone.touched" class="text-danger small">
        Enter a valid phone number.
      </div>
    </div>

    <!-- Address -->
    <div class="mb-3">
      <label for="address" class="form-label">Address:</label>
      <textarea
        id="address"
        name="address"
        [(ngModel)]="vendor.address"
        class="form-control"
        required
        rows="3"
        #address="ngModel"
      ></textarea>
      <div *ngIf="address.invalid && address.touched" class="text-danger small">
        Address is required.
      </div>
    </div>

    <!-- Buttons -->
    <div class="d-flex justify-content-between">
      <button
        type="submit"
        class="btn btn-success"
        [disabled]="vendorForm.invalid"
      >
        Update Vendor
      </button>

      <button type="button" class="btn btn-secondary" routerLink="/vendors">
        Cancel
      </button>
    </div>
  </form>
</div>


//index.html <link
  href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
  rel="stylesheet"
/>



//enable formsmodule & httpclient module

import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent,
    VendorListComponent,
    VendorCreateComponent,
    VendorEditComponent,
    VendorDetailsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

