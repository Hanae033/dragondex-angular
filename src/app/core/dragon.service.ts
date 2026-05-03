import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface Dragon {
  id?: number;
  nombre: string;
  tipo: string;
  poder: number;
  domador_id?: number;
}

@Injectable({ providedIn: 'root' })
export class DragonService {

  private apiUrl = `${environment.apiUrl}/dragons`;

  // BehaviorSubject: estado reactivo de la lista
  private dragonsSubject = new BehaviorSubject<Dragon[]>([]);
  dragons$ = this.dragonsSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadDragons();
  }

  loadDragons(): void {
    this.http.get<Dragon[]>(this.apiUrl)
      .pipe(catchError(() => of([])))
      .subscribe(dragons => this.dragonsSubject.next(dragons));
  }

  getDragons(): Observable<Dragon[]> {
    return this.http.get<Dragon[]>(this.apiUrl);
  }

  addDragon(dragon: Dragon): Observable<Dragon> {
    return this.http.post<Dragon>(this.apiUrl, dragon).pipe(
      tap(nuevo => {
        const actual = this.dragonsSubject.getValue();
        this.dragonsSubject.next([...actual, nuevo]);
      })
    );
  }

  deleteDragon(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        const actual = this.dragonsSubject.getValue();
        this.dragonsSubject.next(actual.filter(d => d.id !== id));
      })
    );
  }
}