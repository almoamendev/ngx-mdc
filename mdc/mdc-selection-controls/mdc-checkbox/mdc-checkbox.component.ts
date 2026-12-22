import { Component, ContentChild, ChangeDetectionStrategy } from '@angular/core';
import { MdcCheckDirective } from './mdc-check.directive';

@Component({
    standalone: false,
    selector: 'mdc-checkbox',
    templateUrl: './mdc-checkbox.component.html',
    styleUrls: ['./mdc-checkbox.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    host: {
        'class': 'mdc-checkbox'
    }
})
export class MdcCheckboxComponent {
    @ContentChild(MdcCheckDirective) checkboxInput: MdcCheckDirective;
}
