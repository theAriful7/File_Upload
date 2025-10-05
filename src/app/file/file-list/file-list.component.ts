import { Component, OnInit } from '@angular/core';
import { FileDTO, FileServiceService } from 'src/app/service/file-service.service';

@Component({
  selector: 'app-file-list',
  templateUrl: './file-list.component.html',
  styleUrls: ['./file-list.component.css']
})
export class FileListComponent implements OnInit{
 files: any[] = [];

  constructor(private fileService: FileServiceService) {}

  ngOnInit(): void {
    this.loadFiles();
  }

  loadFiles() {
    this.fileService.getAllFiles().subscribe({
      next: (data) => {
        this.files = data;
      },
      error: (err) => {
        console.error('Error loading files:', err);
      }
    });
  }
}
