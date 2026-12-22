import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
    standalone: false,
    selector: 'mdc-card',
    templateUrl: './mdc-card.component.html',
    styleUrls: ['./mdc-card.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    host: {
        'class': 'mdc-card'
    }
})
export class MdcCardComponent {
    // constructor(private el: ElementRef) {
    // }
}
