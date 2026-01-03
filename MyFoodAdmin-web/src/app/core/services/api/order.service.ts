import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { Order } from '../../../shared/models/order';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private baseUrl = environment.apiUrl + '/orders';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<Order[]>(this.baseUrl);
  }
}
