import { FocusMonitor } from '@angular/cdk/a11y';
import * as i0 from '@angular/core';
import { InjectionToken, inject, ElementRef, NgZone, Renderer2, input, booleanAttribute, numberAttribute, Input, Directive } from '@angular/core';
import { _CdkPrivateStyleLoader } from '@angular/cdk/private';
import { MatRippleLoader } from './_ripple-loader-chunk.mjs';
import { _animationsDisabled } from './_animation-chunk.mjs';
import { _StructuralStylesLoader } from './_structural-styles-chunk.mjs';

const MAT_BUTTON_CONFIG = new InjectionToken('MAT_BUTTON_CONFIG');
function transformTabIndex(value) {
  return value == null ? undefined : numberAttribute(value);
}
class MatButtonBase {
  _elementRef = inject(ElementRef);
  _ngZone = inject(NgZone);
  _animationsDisabled = _animationsDisabled();
  _config = inject(MAT_BUTTON_CONFIG, {
    optional: true
  });
  _focusMonitor = inject(FocusMonitor);
  _cleanupClick;
  _renderer = inject(Renderer2);
  _rippleLoader = inject(MatRippleLoader);
  _isAnchor;
  _isFab = false;
  color;
  get disableRipple() {
    return this._disableRipple;
  }
  set disableRipple(value) {
    this._disableRipple = value;
    this._updateRippleDisabled();
  }
  _disableRipple = false;
  get disabled() {
    return this._disabled;
  }
  set disabled(value) {
    this._disabled = value;
    this._updateRippleDisabled();
  }
  _disabled = false;
  ariaDisabled;
  disabledInteractive;
  tabIndex;
  set _tabindex(value) {
    this.tabIndex = value;
  }
  showProgress = input(false, {
    ...(ngDevMode ? {
      debugName: "showProgress"
    } : {}),
    transform: booleanAttribute
  });
  constructor() {
    inject(_CdkPrivateStyleLoader).load(_StructuralStylesLoader);
    const element = this._elementRef.nativeElement;
    this._isAnchor = element.tagName === 'A';
    this.disabledInteractive = this._config?.disabledInteractive ?? false;
    this.color = this._config?.color ?? null;
    this._rippleLoader?.configureRipple(element, {
      className: 'mat-mdc-button-ripple'
    });
  }
  ngAfterViewInit() {
    this._focusMonitor.monitor(this._elementRef, true);
    if (this._isAnchor) {
      this._setupAsAnchor();
    }
  }
  ngOnDestroy() {
    this._cleanupClick?.();
    this._focusMonitor.stopMonitoring(this._elementRef);
    this._rippleLoader?.destroyRipple(this._elementRef.nativeElement);
  }
  focus(origin = 'program', options) {
    if (origin) {
      this._focusMonitor.focusVia(this._elementRef.nativeElement, origin, options);
    } else {
      this._elementRef.nativeElement.focus(options);
    }
  }
  _getAriaDisabled() {
    if (this.ariaDisabled != null) {
      return this.ariaDisabled;
    }
    if (this._isAnchor) {
      return this.disabled || null;
    }
    return this.disabled && this.disabledInteractive ? true : null;
  }
  _getDisabledAttribute() {
    return this.disabledInteractive || !this.disabled ? null : true;
  }
  _updateRippleDisabled() {
    this._rippleLoader?.setDisabled(this._elementRef.nativeElement, this.disableRipple || this.disabled);
  }
  _getTabIndex() {
    if (this._isAnchor) {
      return this.disabled && !this.disabledInteractive ? -1 : this.tabIndex;
    }
    return this.tabIndex;
  }
  _setupAsAnchor() {
    this._cleanupClick = this._ngZone.runOutsideAngular(() => this._renderer.listen(this._elementRef.nativeElement, 'click', event => {
      if (this.disabled) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    }));
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.0",
    ngImport: i0,
    type: MatButtonBase,
    deps: [],
    target: i0.ɵɵFactoryTarget.Directive
  });
  static ɵdir = i0.ɵɵngDeclareDirective({
    minVersion: "17.1.0",
    version: "22.4.0-next.0",
    type: MatButtonBase,
    isStandalone: true,
    inputs: {
      color: {
        classPropertyName: "color",
        publicName: "color",
        isSignal: false,
        isRequired: false,
        transformFunction: null
      },
      disableRipple: {
        classPropertyName: "disableRipple",
        publicName: "disableRipple",
        isSignal: false,
        isRequired: false,
        transformFunction: booleanAttribute
      },
      disabled: {
        classPropertyName: "disabled",
        publicName: "disabled",
        isSignal: false,
        isRequired: false,
        transformFunction: booleanAttribute
      },
      ariaDisabled: {
        classPropertyName: "ariaDisabled",
        publicName: "aria-disabled",
        isSignal: false,
        isRequired: false,
        transformFunction: booleanAttribute
      },
      disabledInteractive: {
        classPropertyName: "disabledInteractive",
        publicName: "disabledInteractive",
        isSignal: false,
        isRequired: false,
        transformFunction: booleanAttribute
      },
      tabIndex: {
        classPropertyName: "tabIndex",
        publicName: "tabIndex",
        isSignal: false,
        isRequired: false,
        transformFunction: transformTabIndex
      },
      _tabindex: {
        classPropertyName: "_tabindex",
        publicName: "tabindex",
        isSignal: false,
        isRequired: false,
        transformFunction: transformTabIndex
      },
      showProgress: {
        classPropertyName: "showProgress",
        publicName: "showProgress",
        isSignal: true,
        isRequired: false,
        transformFunction: null
      }
    },
    host: {
      properties: {
        "class": "color ? \"mat-\" + color : \"\"",
        "class.mat-mdc-button-progress-indicator-shown": "showProgress()",
        "attr.disabled": "_getDisabledAttribute()",
        "attr.aria-disabled": "_getAriaDisabled()",
        "attr.tabindex": "_getTabIndex()",
        "class.mat-mdc-button-disabled": "disabled",
        "class.mat-mdc-button-disabled-interactive": "disabledInteractive",
        "class.mat-unthemed": "!color",
        "class._mat-animation-noopable": "_animationsDisabled"
      },
      classAttribute: "mat-mdc-button-base"
    },
    ngImport: i0
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.0",
  ngImport: i0,
  type: MatButtonBase,
  decorators: [{
    type: Directive,
    args: [{
      host: {
        'class': 'mat-mdc-button-base',
        '[class]': 'color ? "mat-" + color : ""',
        '[class.mat-mdc-button-progress-indicator-shown]': 'showProgress()',
        '[attr.disabled]': '_getDisabledAttribute()',
        '[attr.aria-disabled]': '_getAriaDisabled()',
        '[attr.tabindex]': '_getTabIndex()',
        '[class.mat-mdc-button-disabled]': 'disabled',
        '[class.mat-mdc-button-disabled-interactive]': 'disabledInteractive',
        '[class.mat-unthemed]': '!color',
        '[class._mat-animation-noopable]': '_animationsDisabled'
      }
    }]
  }],
  ctorParameters: () => [],
  propDecorators: {
    color: [{
      type: Input
    }],
    disableRipple: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    ariaDisabled: [{
      type: Input,
      args: [{
        transform: booleanAttribute,
        alias: 'aria-disabled'
      }]
    }],
    disabledInteractive: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    tabIndex: [{
      type: Input,
      args: [{
        transform: transformTabIndex
      }]
    }],
    _tabindex: [{
      type: Input,
      args: [{
        alias: 'tabindex',
        transform: transformTabIndex
      }]
    }],
    showProgress: [{
      type: i0.Input,
      args: [{
        isSignal: true,
        alias: "showProgress",
        required: false
      }]
    }]
  }
});

export { MAT_BUTTON_CONFIG, MatButtonBase };
//# sourceMappingURL=_button-base-chunk.mjs.map
