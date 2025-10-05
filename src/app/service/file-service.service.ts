import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';


export interface FileDTO {
  id: number;
  originalName: string;
  fileType: string;
  fileSize: number;
  uploadTime: string;
}


@Injectable({
  providedIn: 'root'
})
export class FileServiceService {

  private baseUrl = 'http://localhost:8080/api'; // Spring Boot API base URL

  constructor(private http: HttpClient) { }

  // Upload file
  uploadFile(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.baseUrl}/upload`, formData);
  }

  // Get all uploaded files
  getAllFiles(): Observable<FileDTO[]> {
    return this.http.get<FileDTO[]>(`${this.baseUrl}/files`);
  }
}
