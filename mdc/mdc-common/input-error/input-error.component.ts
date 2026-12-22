import { Component, ElementRef, Input, ChangeDetectionStrategy } from '@angular/core';
import { AbstractControl, FormControl } from '@angular/forms';
import { TranslocoPipe } from '@jsverse/transloco';
import { CapitalizePipe } from '@pipes';

@Component({
    standalone: true,
    imports: [
        TranslocoPipe,
        CapitalizePipe
    ],
    selector: 'mdc-input-error',
    templateUrl: './input-error.component.html',
    styleUrls: ['./input-error.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    host: {
        'class': 'mdc-help-block'
    }
})
export class MdcInputErrorComponent {
    @Input() label: string | string;
    @Input() input: FormControl | AbstractControl;

    constructor(private el: ElementRef) {
    }

    get element(): ElementRef {
        return this.el;
    }
}
