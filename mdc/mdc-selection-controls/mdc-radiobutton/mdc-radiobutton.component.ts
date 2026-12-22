import { Component, ContentChild, ChangeDetectionStrategy } from '@angular/core';
import { MdcRadioDirective } from './mdc-radio.directive';

@Component({
    standalone: false,
    selector: 'mdc-radiobutton',
    templateUrl: './mdc-radiobutton.component.html',
    styleUrls: ['./mdc-radiobutton.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    host: {
        'class': 'mdc-radiobutton'
    }
})
export class MdcRadiobuttonComponent {
    @ContentChild(MdcRadioDirective) radioInput: MdcRadioDirective;
}
