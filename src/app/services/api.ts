import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Api {
  private apiUrl = '/api';

  constructor(private http: HttpClient) {}

  login(credentials: { email?: string; username?: string; password: string }): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/auth/login`, credentials);
  }

  getDeliveryPersonByUserId(userId: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/delivery/by-user/${userId}`);
  }

  getAssignedOrders(status?: string): Observable<any[]> {
    const params: any = {};
    if (status) params.status = status;
    return this.http.get<any[]>(`${this.apiUrl}/delivery/orders/assigned`, { params });
  }

  updateOrderStatus(orderId: string, data: { status: string; observaciones?: string; facturaImage?: string }): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/delivery/orders/${orderId}/status`, data);
  }

  updateLocation(deliveryPersonId: string, location: { lat: number; lng: number }): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/delivery/${deliveryPersonId}/location`, location);
  }

  getOrderTracking(orderId: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/delivery/order/${orderId}/tracking`);
  }

  autocompleteAddress(input: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/delivery/maps/autocomplete`, { params: { input } });
  }

  geocodeAddress(address: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/delivery/maps/geocode`, { params: { address } });
  }
}
