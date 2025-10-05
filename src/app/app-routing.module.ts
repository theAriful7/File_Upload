import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FileFormComponent } from './file/file-form/file-form.component';
import { FileListComponent } from './file/file-list/file-list.component';

const routes: Routes = [
    { path: '', component: FileListComponent},
  { path: 'upload', component: FileFormComponent },
  { path: 'files', component: FileListComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
