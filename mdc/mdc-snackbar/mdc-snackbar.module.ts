import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MdcSnackbarsComponent } from './mdc-snackbars/mdc-snackbars.component';
import { MdcSnackbarItemComponent } from './mdc-snackbar-item/mdc-snackbar-item.component';
import { MdcButtonModule } from '../mdc-button/mdc-button.module';
import { TranslocoPipe } from '@jsverse/transloco';

@NgModule({
    declarations: [
        MdcSnackbarsComponent,
        MdcSnackbarItemComponent
    ],
    imports: [
        CommonModule,
        TranslocoPipe,
        MdcButtonModule
    ],
    exports: [
        MdcSnackbarsComponent
    ]
})
export class MdcSnackbarModule { }
