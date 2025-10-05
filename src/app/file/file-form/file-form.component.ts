import { Component } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { FileServiceService } from 'src/app/service/file-service.service';

@Component({
  selector: 'app-file-form',
  templateUrl: './file-form.component.html',
  styleUrls: ['./file-form.component.css']
})
export class FileFormComponent {
  uploadForm: FormGroup;
  selectedFile!: File;
  previewUrl: string | ArrayBuffer | null = null;
  isImage: boolean = false;

  constructor(private fb: FormBuilder, private fileService: FileServiceService) {
    this.uploadForm = this.fb.group({
      originalName: [''],
      fileType: [''],
      fileSize: ['']
    });
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];

    if (this.selectedFile) {
      this.uploadForm.patchValue({
        originalName: this.selectedFile.name,
        fileType: this.selectedFile.type,
        fileSize: (this.selectedFile.size / 1024).toFixed(2)
      });

      // check if image
      this.isImage = this.selectedFile.type.startsWith('image/');

      if (this.isImage) {
        const reader = new FileReader();
        reader.onload = () => {
          this.previewUrl = reader.result;
        };
        reader.readAsDataURL(this.selectedFile);
      } else {
        this.previewUrl = null;
      }
    }
  }

  onSubmit() {
    if (!this.selectedFile) {
      alert('Please select a file first!');
      return;
    }

    this.fileService.uploadFile(this.selectedFile).subscribe({
      next: (res) => {
        console.log('Uploaded:', res);
        alert('Upload successful!');
      },
      error: (err) => {
        console.error(err);
        alert('Upload failed!');
      }
    });
  }
}
