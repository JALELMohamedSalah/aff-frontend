import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Vendor } from '../models/vendor.model';

@Injectable({
  providedIn: 'root',
})
export class VendorService {

  private baseUrl= 'http://localhost:8080/vendor';
  constructor(private http: HttpClient){}

  getAllVendors(): Observable<Vendor[]>{
    return this.http.get<Vendor[]>(`${this.baseUrl}/vendorlist`);
  }


  getVendorById(id:number): Observable<Vendor>{
    return this.http.get<Vendor>(`${this.baseUrl}/getvendorDetails/${id}`);
  }

  UpdateVendor(id: number, vendor: Vendor): Observable<Vendor> {
    return this.http.put<Vendor>(`${this.baseUrl}/updateVendor/${id}`,vendor);
  }
  createVendor(vendor: Vendor): Observable<Vendor>{
    return this.http.post<Vendor>(`${this.baseUrl}/addVendor`, vendor);
  } 

  deleteVendor(id:number): Observable<void>{
    return this.http.delete<void>(`${this.baseUrl}/deleteVendor/${id}`,{ responseType: 'text' as 'json' });
  }
  

}
