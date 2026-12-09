import { MatSelect, MatSelectTrigger } from './_select-chunk.mjs';
export { MAT_SELECT_CONFIG, MAT_SELECT_SCROLL_STRATEGY, MAT_SELECT_TRIGGER, MatSelectChange } from './_select-chunk.mjs';
export { MatError, MatFormField, MatHint, MatLabel, MatPrefix, MatSuffix } from './_form-field-chunk.mjs';
export { MatOptgroup, MatOption } from './_option-chunk.mjs';
import { OverlayModule } from '@angular/cdk/overlay';
import * as i0 from '@angular/core';
import { NgModule } from '@angular/core';
import { CdkScrollableModule } from '@angular/cdk/scrolling';
import { BidiModule } from '@angular/cdk/bidi';
import { MatFormFieldModule } from './form-field.mjs';
import { MatOptionModule } from './_option-module-chunk.mjs';
import '@angular/cdk/a11y';
import '@angular/cdk/collections';
import '@angular/cdk/keycodes';
import '@angular/forms';
import '@angular/cdk/platform';
import '@angular/forms/signals';
import 'rxjs';
import 'rxjs/operators';
import './_animation-chunk.mjs';
import '@angular/cdk/layout';
import './_error-options-chunk.mjs';
import './_error-state-chunk.mjs';
import '@angular/cdk/coercion';
import '@angular/common';
import '@angular/cdk/observers/private';
import './_ripple-chunk.mjs';
import '@angular/cdk/private';
import './_pseudo-checkbox-chunk.mjs';
import './_structural-styles-chunk.mjs';

class MatSelectModule {
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.0",
    ngImport: i0,
    type: MatSelectModule,
    deps: [],
    target: i0.ɵɵFactoryTarget.NgModule
  });
  static ɵmod = i0.ɵɵngDeclareNgModule({
    minVersion: "14.0.0",
    version: "22.4.0-next.0",
    ngImport: i0,
    type: MatSelectModule,
    imports: [OverlayModule, MatOptionModule, MatSelect, MatSelectTrigger],
    exports: [BidiModule, CdkScrollableModule, MatFormFieldModule, MatSelect, MatSelectTrigger, MatOptionModule]
  });
  static ɵinj = i0.ɵɵngDeclareInjector({
    minVersion: "12.0.0",
    version: "22.4.0-next.0",
    ngImport: i0,
    type: MatSelectModule,
    imports: [OverlayModule, MatOptionModule, BidiModule, CdkScrollableModule, MatFormFieldModule, MatOptionModule]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.0",
  ngImport: i0,
  type: MatSelectModule,
  decorators: [{
    type: NgModule,
    args: [{
      imports: [OverlayModule, MatOptionModule, MatSelect, MatSelectTrigger],
      exports: [BidiModule, CdkScrollableModule, MatFormFieldModule, MatSelect, MatSelectTrigger, MatOptionModule]
    }]
  }]
});

export { MatSelect, MatSelectModule, MatSelectTrigger };
//# sourceMappingURL=select.mjs.map
