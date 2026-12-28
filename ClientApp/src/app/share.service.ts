import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
 })
 
export class ShareService {

  private formDataSource = new BehaviorSubject('');
  currentFormData = this.formDataSource.asObservable();

  constructor() { }

  changeFormData(formData: string) {
    this.formDataSource.next(formData);
  }

}