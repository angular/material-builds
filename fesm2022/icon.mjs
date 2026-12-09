import { MatIcon } from './_icon-chunk.mjs';
export { MAT_ICON_DEFAULT_OPTIONS, MAT_ICON_LOCATION } from './_icon-chunk.mjs';
import { BidiModule } from '@angular/cdk/bidi';
import * as i0 from '@angular/core';
import { NgModule } from '@angular/core';
export { MatIconRegistry, getMatIconFailedToSanitizeLiteralError, getMatIconFailedToSanitizeUrlError, getMatIconNameNotFoundError, getMatIconNoHttpProviderError } from './_icon-registry-chunk.mjs';
import 'rxjs';
import 'rxjs/operators';
import '@angular/cdk/private';
import '@angular/common/http';
import '@angular/platform-browser';

class MatIconModule {
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.0",
    ngImport: i0,
    type: MatIconModule,
    deps: [],
    target: i0.ɵɵFactoryTarget.NgModule
  });
  static ɵmod = i0.ɵɵngDeclareNgModule({
    minVersion: "14.0.0",
    version: "22.4.0-next.0",
    ngImport: i0,
    type: MatIconModule,
    imports: [MatIcon],
    exports: [MatIcon, BidiModule]
  });
  static ɵinj = i0.ɵɵngDeclareInjector({
    minVersion: "12.0.0",
    version: "22.4.0-next.0",
    ngImport: i0,
    type: MatIconModule,
    imports: [BidiModule]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.0",
  ngImport: i0,
  type: MatIconModule,
  decorators: [{
    type: NgModule,
    args: [{
      imports: [MatIcon],
      exports: [MatIcon, BidiModule]
    }]
  }]
});

export { MatIcon, MatIconModule };
//# sourceMappingURL=icon.mjs.map
