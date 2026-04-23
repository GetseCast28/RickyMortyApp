import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class RickMortyService{
  private Urlrickymorty = 'https://rickandmortyapi.com/api/character';
  private favoritos_local = 'mis_favoritos';

  constructor(private http: HttpClient) { }

  getCharacters(pagina: number,name: string): Observable<any> {
    return this.http.get(`${this.Urlrickymorty}/?page=${pagina}&name=${name}`);
  }

  obtieneFavs(): number[]{
    const favs = localStorage.getItem(this.favoritos_local);
    console.log(favs);
    return favs ? JSON.parse(favs) : [];
  }

  agregaFavorito(id: number): void {
    let favs = this.obtieneFavs();
    if (favs.includes(id)) {
      favs = favs.filter(fId => fId !== id);
    } else {
      favs.push(id);
    }
    localStorage.setItem(this.favoritos_local, JSON.stringify(favs));
  }

  getMultipleCharacters(ids: number[]): Observable<any> {
    if (ids.length === 0) return new Observable(observer => observer.next({ results: [] }));
    return this.http.get(`${this.Urlrickymorty}/${ids}`);
  }


}
