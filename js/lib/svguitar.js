"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SVGuitarChord = exports.ElementType = exports.Orientation = exports.ChordStyle = exports.Shape = exports.FretLabelFormat = exports.FretLabelPosition = exports.SILENT = exports.OPEN = exports.BarreChordStyle = exports.registerWindow = void 0;
var constants_1 = require("./constants");
var renderer_1 = require("./renderer");
var range_1 = require("./utils/range");
var numbers_1 = require("./utils/numbers");
var renderer_2 = require("./renderer/renderer");
// svg.js is bundled, so headless users must register their window on this copy of it
var svg_js_1 = require("@svgdotjs/svg.js");
Object.defineProperty(exports, "registerWindow", { enumerable: true, get: function () { return svg_js_1.registerWindow; } });
var BarreChordStyle;
(function (BarreChordStyle) {
    BarreChordStyle["RECTANGLE"] = "rectangle";
    BarreChordStyle["ARC"] = "arc";
})(BarreChordStyle = exports.BarreChordStyle || (exports.BarreChordStyle = {}));
/**
 * Value for an open string (O)
 */
exports.OPEN = 0;
/**
 * Value for a silent string (X)
 */
exports.SILENT = 'x';
/**
 * Possible positions of the fret label (eg. "3fr").
 */
var FretLabelPosition;
(function (FretLabelPosition) {
    FretLabelPosition["LEFT"] = "left";
    FretLabelPosition["RIGHT"] = "right";
})(FretLabelPosition = exports.FretLabelPosition || (exports.FretLabelPosition = {}));
/**
 * Formats of the fret label for position 5.
 */
var FretLabelFormat;
(function (FretLabelFormat) {
    /** 5fr */
    FretLabelFormat["FR"] = "fr";
    /** 5 */
    FretLabelFormat["NUMBER"] = "number";
    /** V */
    FretLabelFormat["ROMAN"] = "roman";
    /** 5th, with a superscript "th" */
    FretLabelFormat["ORDINAL"] = "ordinal";
    /** 5th Fr, with a superscript "th" */
    FretLabelFormat["ORDINAL_WITH_FR"] = "ordinal-with-fr";
})(FretLabelFormat = exports.FretLabelFormat || (exports.FretLabelFormat = {}));
var Shape;
(function (Shape) {
    Shape["CIRCLE"] = "circle";
    Shape["SQUARE"] = "square";
    Shape["TRIANGLE"] = "triangle";
    Shape["PENTAGON"] = "pentagon";
})(Shape = exports.Shape || (exports.Shape = {}));
var ChordStyle;
(function (ChordStyle) {
    ChordStyle["normal"] = "normal";
    ChordStyle["handdrawn"] = "handdrawn";
})(ChordStyle = exports.ChordStyle || (exports.ChordStyle = {}));
var Orientation;
(function (Orientation) {
    Orientation["vertical"] = "vertical";
    Orientation["horizontal"] = "horizontal";
})(Orientation = exports.Orientation || (exports.Orientation = {}));
var ElementType;
(function (ElementType) {
    ElementType["FRET"] = "fret";
    ElementType["STRING"] = "string";
    ElementType["BARRE"] = "barre";
    ElementType["BARRE_TEXT"] = "barre-text";
    ElementType["FINGER"] = "finger";
    ElementType["TITLE"] = "title";
    ElementType["TUNING"] = "tuning";
    ElementType["FRET_POSITION"] = "fret-position";
    ElementType["FRET_MARKER"] = "fret-marker";
    ElementType["STRING_TEXT"] = "string-text";
    ElementType["SILENT_STRING"] = "silent-string";
    ElementType["OPEN_STRING"] = "open-string";
    ElementType["WATERMARK"] = "watermark";
})(ElementType = exports.ElementType || (exports.ElementType = {}));
var defaultSettings = {
    style: ChordStyle.normal,
    strings: 6,
    frets: 5,
    position: 1,
    tuning: [],
    tuningsFontSize: 28,
    fretLabelFontSize: 38,
    fretLabelPosition: FretLabelPosition.RIGHT,
    fingerSize: 0.65,
    fingerTextColor: '#FFF',
    fingerTextSize: 24,
    fingerStrokeWidth: 0,
    barreChordStyle: BarreChordStyle.RECTANGLE,
    barreChordStrokeWidth: 0,
    sidePadding: 0.2,
    titleFontSize: 48,
    titleBottomMargin: 0,
    color: '#000',
    emptyStringIndicatorSize: 0.6,
    strokeWidth: 2,
    nutWidth: 10,
    fretSize: 1.5,
    barreChordRadius: 0.25,
    fontFamily: 'Arial, "Helvetica Neue", Helvetica, sans-serif',
    shape: Shape.CIRCLE,
    orientation: Orientation.vertical,
    leftHanded: false,
    watermarkFontSize: 12,
    noPosition: false,
    fretMarkerColor: 'rgba(0, 0, 0, 0.2)',
    fretMarkerSize: 0.4,
    doubleFretMarkerDistance: 0.4,
    fretMarkerShape: Shape.CIRCLE,
    showFretMarkers: true,
};
var SVGuitarChord = /** @class */ (function () {
    /**
     * @param container The element into which the chord diagram is rendered. This can either be a
     * CSS selector or a DOM element. If omitted, the diagram is rendered detached from the DOM and
     * can be exported as a string with {@link toSvg}. This is useful for generating SVG files in a
     * Node.js script without a browser.
     */
    function SVGuitarChord(container) {
        var _this = this;
        this.container = container;
        this.settings = {};
        this.chordInternal = { fingers: [], barres: [] };
        // apply plugins
        // https://stackoverflow.com/a/16345172
        var classConstructor = this.constructor;
        classConstructor.plugins.forEach(function (plugin) {
            Object.assign(_this, plugin(_this));
        });
    }
    // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
    SVGuitarChord.plugin = function (plugin) {
        var _a;
        var currentPlugins = this.plugins;
        var BaseWithPlugins = (_a = /** @class */ (function (_super) {
                __extends(class_1, _super);
                function class_1() {
                    return _super !== null && _super.apply(this, arguments) || this;
                }
                return class_1;
            }(this)),
            _a.plugins = currentPlugins.concat(plugin),
            _a);
        return BaseWithPlugins;
    };
    Object.defineProperty(SVGuitarChord.prototype, "renderer", {
        get: function () {
            var _a;
            if (!this.rendererInternal) {
                var style = (_a = this.settings.style) !== null && _a !== void 0 ? _a : defaultSettings.style;
                switch (style) {
                    case ChordStyle.normal:
                        this.rendererInternal = new renderer_1.SvgJsRenderer(this.container);
                        break;
                    case ChordStyle.handdrawn:
                        this.rendererInternal = new renderer_1.RoughJsRenderer(this.container);
                        break;
                    default:
                        throw new Error("".concat(style, " is not a valid chord diagram style."));
                }
            }
            return this.rendererInternal;
        },
        enumerable: false,
        configurable: true
    });
    SVGuitarChord.prototype.configure = function (settings) {
        SVGuitarChord.sanityCheckSettings(settings);
        // special case for style: remove current renderer instance if style changed. The new renderer
        // instance will be created lazily.
        if (settings.style !== this.settings.style) {
            this.renderer.remove();
            delete this.rendererInternal;
            delete this.fontsLoading;
        }
        this.settings = __assign(__assign({}, this.settings), settings);
        return this;
    };
    SVGuitarChord.prototype.chord = function (chord) {
        this.chordInternal = chord;
        return this;
    };
    SVGuitarChord.prototype.draw = function () {
        var _a;
        this.mirrorWidth = undefined;
        if ((_a = this.settings.leftHanded) !== null && _a !== void 0 ? _a : defaultSettings.leftHanded) {
            // A horizontal diagram is mirrored across its total width, which is only known after drawing
            // it. So we draw it once without mirroring to get the width and then draw it again.
            this.mirrorWidth =
                this.orientation === Orientation.vertical
                    ? constants_1.constants.width
                    : this.drawDiagram().diagramWidth;
        }
        var _b = this.drawDiagram(), width = _b.width, height = _b.height;
        this.redrawWhenFontsLoad();
        return { width: width, height: height };
    };
    /**
     * A diagram drawn before its fonts have loaded is laid out with a fallback font, so it's drawn
     * again once they have.
     */
    SVGuitarChord.prototype.redrawWhenFontsLoad = function () {
        var _this = this;
        var fontsLoading = this.renderer.fontsLoading();
        this.fontsLoading = fontsLoading;
        fontsLoading === null || fontsLoading === void 0 ? void 0 : fontsLoading.then(function () {
            if (_this.fontsLoading === fontsLoading) {
                _this.draw();
            }
        }, function () { return undefined; });
    };
    SVGuitarChord.prototype.drawDiagram = function () {
        var _a;
        this.clear();
        this.drawBackground();
        if (this.settings.svgTitle) {
            this.renderer.title(this.settings.svgTitle);
        }
        var y;
        y = this.drawTitle((_a = this.settings.titleFontSize) !== null && _a !== void 0 ? _a : defaultSettings.titleFontSize);
        y = this.drawEmptyStringIndicators(y);
        y = this.drawTopFret(y);
        var fretLabel = this.drawPosition(y);
        y = this.drawGrid(y);
        y = this.drawTunings(y);
        y = this.drawWatermark(y);
        // now set the final height of the svg (and add some padding relative to the fret spacing)
        y += this.fretSpacing() / 10;
        var width = this.width(constants_1.constants.width, y);
        var height = this.height(y, constants_1.constants.width);
        var overflowX = fretLabel
            ? Math.max(0, -fretLabel.x, fretLabel.x + fretLabel.width - width)
            : 0;
        var overflowY = fretLabel
            ? Math.max(0, -fretLabel.y, fretLabel.y + fretLabel.height - height)
            : 0;
        this.renderer.size(width + 2 * overflowX, height + 2 * overflowY, -overflowX, -overflowY);
        this.drawTopEdges(y, overflowX, overflowY);
        return {
            width: width + 2 * overflowX,
            height: height + 2 * overflowY,
            diagramWidth: width,
        };
    };
    SVGuitarChord.sanityCheckSettings = function (settings) {
        if (typeof settings.strings !== 'undefined' && settings.strings <= 1) {
            throw new Error('Must have at least 2 strings');
        }
        if (typeof settings.frets !== 'undefined' && settings.frets < 0) {
            throw new Error('Cannot have less than 0 frets');
        }
        if (typeof settings.position !== 'undefined' && settings.position < 1) {
            throw new Error('Position cannot be less than 1');
        }
        if (typeof settings.fretSize !== 'undefined' && settings.fretSize < 0) {
            throw new Error('Fret size cannot be smaller than 0');
        }
        if (typeof settings.fingerSize !== 'undefined' && settings.fingerSize < 0) {
            throw new Error('Finger size cannot be smaller than 0');
        }
        if (typeof settings.strokeWidth !== 'undefined' && settings.strokeWidth < 0) {
            throw new Error('Stroke width cannot be smaller than 0');
        }
        if (typeof settings.doubleFretMarkerDistance !== 'undefined' &&
            settings.doubleFretMarkerDistance < 0 &&
            settings.doubleFretMarkerDistance > 1) {
            throw new Error('Double fret marker distance has to be a number between [0, 1]');
        }
    };
    SVGuitarChord.prototype.drawTunings = function (y) {
        var _this = this;
        var _a, _b, _c, _d, _e;
        // add some padding relative to the fret spacing
        var padding = this.fretSpacing() / 5;
        var stringXPositions = this.stringXPos();
        var strings = this.numStrings();
        var color = (_b = (_a = this.settings.tuningsColor) !== null && _a !== void 0 ? _a : this.settings.color) !== null && _b !== void 0 ? _b : defaultSettings.color;
        var tuning = (_c = this.settings.tuning) !== null && _c !== void 0 ? _c : defaultSettings.tuning;
        var fontFamily = (_d = this.settings.fontFamily) !== null && _d !== void 0 ? _d : defaultSettings.fontFamily;
        var tuningsFontSize = (_e = this.settings.tuningsFontSize) !== null && _e !== void 0 ? _e : defaultSettings.tuningsFontSize;
        var text;
        tuning.forEach(function (tuning_, i) {
            if (i < strings) {
                var classNames = [ElementType.TUNING, "".concat(ElementType.TUNING, "-").concat(i)];
                var _a = _this.coordinates(stringXPositions[i], y + padding), textX = _a.x, textY = _a.y;
                var tuningText = _this.renderer.text(tuning_, textX, textY, tuningsFontSize, color, fontFamily, renderer_1.Alignment.MIDDLE, classNames, true);
                if (tuning_) {
                    text = tuningText;
                }
            }
        });
        if (text) {
            return y + this.height(text.height, text.width);
        }
        return y;
    };
    SVGuitarChord.prototype.drawWatermark = function (y) {
        var _a, _b, _c, _d, _e, _f;
        if (!this.settings.watermark) {
            return y;
        }
        var padding = this.fretSpacing() / 5;
        var orientation = (_a = this.settings.orientation) !== null && _a !== void 0 ? _a : defaultSettings.orientation;
        var stringXPositions = this.stringXPos();
        var endX = stringXPositions[stringXPositions.length - 1];
        var startX = stringXPositions[0];
        var color = (_c = (_b = this.settings.watermarkColor) !== null && _b !== void 0 ? _b : this.settings.color) !== null && _c !== void 0 ? _c : defaultSettings.color;
        var fontSize = (_d = this.settings.watermarkFontSize) !== null && _d !== void 0 ? _d : defaultSettings.watermarkFontSize;
        var fontFamily = (_f = (_e = this.settings.watermarkFontFamily) !== null && _e !== void 0 ? _e : this.settings.fontFamily) !== null && _f !== void 0 ? _f : defaultSettings.fontFamily;
        var lastFret = y;
        var firstFret = y - this.numFrets() * this.fretSpacing();
        var _g = orientation === Orientation.vertical
            ? this.coordinates(startX + (endX - startX) / 2, y + padding)
            : this.coordinates(startX - padding, firstFret + (lastFret - firstFret) / 2), textX = _g.x, textY = _g.y;
        var height = this.renderer.text(this.settings.watermark, textX, textY, fontSize, color, fontFamily, renderer_1.Alignment.MIDDLE, ElementType.WATERMARK).height;
        return y + height * 2;
    };
    SVGuitarChord.prototype.drawPosition = function (y) {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        var position = (_b = (_a = this.chordInternal.position) !== null && _a !== void 0 ? _a : this.settings.position) !== null && _b !== void 0 ? _b : defaultSettings.position;
        var noPosition = (_c = this.settings.noPosition) !== null && _c !== void 0 ? _c : defaultSettings.noPosition;
        if (position <= 1 || noPosition) {
            return undefined;
        }
        var stringXPositions = this.stringXPos();
        var endX = stringXPositions[stringXPositions.length - 1];
        var startX = stringXPositions[0];
        var text = this.fretLabel(position);
        var size = (_d = this.settings.fretLabelFontSize) !== null && _d !== void 0 ? _d : defaultSettings.fretLabelFontSize;
        var color = (_f = (_e = this.settings.fretLabelColor) !== null && _e !== void 0 ? _e : this.settings.color) !== null && _f !== void 0 ? _f : defaultSettings.color;
        var fingerSize = this.stringSpacing() * ((_g = this.settings.fingerSize) !== null && _g !== void 0 ? _g : defaultSettings.fingerSize);
        var fontFamily = (_h = this.settings.fontFamily) !== null && _h !== void 0 ? _h : defaultSettings.fontFamily;
        var fretLabelPosition = this.effectiveFretLabelPosition();
        // add some padding relative to the string spacing. Also make sure the padding is at least
        // 1/2 fingerSize plus some padding to prevent the finger overlapping the position label.
        var padding = Math.max(this.stringSpacing() / 5, fingerSize / 2 + 5);
        var className = ElementType.FRET_POSITION;
        if (this.orientation === Orientation.vertical) {
            return fretLabelPosition === FretLabelPosition.RIGHT
                ? this.renderer.text(text, endX + padding, y, size, color, fontFamily, renderer_1.Alignment.LEFT, className)
                : this.renderer.text(text, startX - padding, y, size, color, fontFamily, renderer_1.Alignment.RIGHT, className);
        }
        // Horizontal orientation
        var measuredText = this.renderer.text(text, 0, 0, size, color, fontFamily, renderer_1.Alignment.MIDDLE, className, true);
        var distance = Math.max(padding, measuredText.height / 2);
        measuredText.remove();
        var _j = fretLabelPosition === FretLabelPosition.RIGHT
            ? this.coordinates(endX + distance, y)
            : this.coordinates(startX - distance, y), textX = _j.x, textY = _j.y;
        return this.renderer.text(text, textX, textY, size, color, fontFamily, renderer_1.Alignment.MIDDLE, className, true);
    };
    SVGuitarChord.prototype.fretLabel = function (position) {
        var _a;
        var format = (_a = this.settings.fretLabelFormat) !== null && _a !== void 0 ? _a : FretLabelFormat.FR;
        if (typeof format === 'function') {
            return format(position);
        }
        switch (format) {
            case FretLabelFormat.NUMBER:
                return String(position);
            case FretLabelFormat.ROMAN:
                return (0, numbers_1.toRoman)(position);
            case FretLabelFormat.ORDINAL:
                return [{ text: String(position) }, { text: (0, numbers_1.ordinalSuffix)(position), superscript: true }];
            case FretLabelFormat.ORDINAL_WITH_FR:
                return [
                    { text: String(position) },
                    { text: (0, numbers_1.ordinalSuffix)(position), superscript: true },
                    { text: ' Fr' },
                ];
            default:
                return "".concat(position, "fr");
        }
    };
    /**
     * Hack to prevent the empty space of the svg from being cut off without having to define a
     * fixed width
     */
    SVGuitarChord.prototype.drawTopEdges = function (y, overflowX, overflowY) {
        var _a;
        if (overflowX === void 0) { overflowX = 0; }
        if (overflowY === void 0) { overflowY = 0; }
        var orientation = (_a = this.settings.orientation) !== null && _a !== void 0 ? _a : defaultSettings.orientation;
        var xTopRight = orientation === Orientation.vertical ? constants_1.constants.width : y;
        this.renderer.circle(-overflowX, -overflowY, 0, 0, 'transparent', 'none', 'top-left');
        this.renderer.circle(xTopRight + overflowX, -overflowY, 0, 0, 'transparent', 'none', 'top-right');
    };
    SVGuitarChord.prototype.drawBackground = function () {
        if (this.settings.backgroundColor) {
            this.renderer.background(this.settings.backgroundColor);
        }
    };
    SVGuitarChord.prototype.topFretSize = function () {
        var _a, _b, _c, _d, _e;
        var strokeWidth = this.strokeWidth();
        var position = (_b = (_a = this.chordInternal.position) !== null && _a !== void 0 ? _a : this.settings.position) !== null && _b !== void 0 ? _b : defaultSettings.position;
        var noPositon = (_c = this.settings.noPosition) !== null && _c !== void 0 ? _c : defaultSettings.noPosition;
        var nutWidth = (_e = (_d = this.settings.nutWidth) !== null && _d !== void 0 ? _d : this.settings.nutWidth) !== null && _e !== void 0 ? _e : defaultSettings.nutWidth;
        return position > 1 || noPositon ? strokeWidth : nutWidth;
    };
    SVGuitarChord.prototype.drawTopFret = function (y) {
        var _a, _b;
        var strokeWidth = this.strokeWidth();
        var stringXpositions = this.stringXPos();
        var startX = stringXpositions[0] - strokeWidth / 2;
        var endX = stringXpositions[stringXpositions.length - 1] + strokeWidth / 2;
        var color = (_b = (_a = this.settings.fretColor) !== null && _a !== void 0 ? _a : this.settings.color) !== null && _b !== void 0 ? _b : defaultSettings.color;
        var fretSize = this.topFretSize();
        var _c = this.coordinates(startX, y + fretSize / 2), lineX1 = _c.x, lineY1 = _c.y;
        var _d = this.coordinates(endX, y + fretSize / 2), lineX2 = _d.x, lineY2 = _d.y;
        this.renderer.line(lineX1, lineY1, lineX2, lineY2, fretSize, color, ['top-fret', 'fret-0']);
        return y + fretSize;
    };
    SVGuitarChord.prototype.stringXPos = function () {
        var _a;
        var strings = this.numStrings();
        var sidePadding = (_a = this.settings.sidePadding) !== null && _a !== void 0 ? _a : defaultSettings.sidePadding;
        var startX = constants_1.constants.width * sidePadding;
        var stringsSpacing = this.stringSpacing();
        return (0, range_1.range)(strings).map(function (i) { return startX + stringsSpacing * i; });
    };
    SVGuitarChord.prototype.numStrings = function () {
        var _a;
        return (_a = this.settings.strings) !== null && _a !== void 0 ? _a : defaultSettings.strings;
    };
    SVGuitarChord.prototype.numFrets = function () {
        var _a;
        return (_a = this.settings.frets) !== null && _a !== void 0 ? _a : defaultSettings.frets;
    };
    SVGuitarChord.prototype.stringSpacing = function () {
        var _a;
        var sidePadding = (_a = this.settings.sidePadding) !== null && _a !== void 0 ? _a : defaultSettings.sidePadding;
        var strings = this.numStrings();
        var startX = constants_1.constants.width * sidePadding;
        var endX = constants_1.constants.width - startX;
        var width = endX - startX;
        return width / (strings - 1);
    };
    SVGuitarChord.prototype.fingerSize = function () {
        var _a;
        var relativeFingerSize = (_a = this.settings.fingerSize) !== null && _a !== void 0 ? _a : defaultSettings.fingerSize;
        return relativeFingerSize * this.stringSpacing();
    };
    SVGuitarChord.prototype.arcBarHeight = function () {
        return this.fingerSize() / 1.5;
    };
    SVGuitarChord.prototype.strokeWidth = function () {
        var _a;
        return (_a = this.settings.strokeWidth) !== null && _a !== void 0 ? _a : defaultSettings.strokeWidth;
    };
    SVGuitarChord.prototype.fretSpacing = function () {
        var _a;
        var stringSpacing = this.stringSpacing();
        var fretSize = (_a = this.settings.fretSize) !== null && _a !== void 0 ? _a : defaultSettings.fretSize;
        return stringSpacing * fretSize;
    };
    SVGuitarChord.prototype.fretLinesYPos = function (startY) {
        var frets = this.numFrets();
        var fretSpacing = this.fretSpacing();
        return (0, range_1.range)(frets, 1).map(function (i) { return startY + fretSpacing * i; });
    };
    SVGuitarChord.prototype.toArrayIndex = function (stringIndex) {
        var strings = this.numStrings();
        return Math.abs(stringIndex - strings);
    };
    SVGuitarChord.prototype.drawEmptyStringIndicators = function (y) {
        var _this = this;
        var _a, _b, _c, _d, _e, _f;
        var stringXPositions = this.stringXPos();
        var stringSpacing = this.stringSpacing();
        var emptyStringIndicatorSize = (_a = this.settings.emptyStringIndicatorSize) !== null && _a !== void 0 ? _a : defaultSettings.emptyStringIndicatorSize;
        var size = emptyStringIndicatorSize * stringSpacing;
        // add some space above and below the indicator, relative to the indicator size
        var padding = size / 3;
        var color = (_b = this.settings.color) !== null && _b !== void 0 ? _b : defaultSettings.color;
        var strokeWidth = (_c = this.settings.strokeWidth) !== null && _c !== void 0 ? _c : defaultSettings.strokeWidth;
        var hasEmpty = false;
        this.chordInternal.fingers
            .filter(function (_a) {
            var _b = __read(_a, 2), value = _b[1];
            return value === exports.SILENT || value === exports.OPEN;
        })
            .map(function (_a) {
            var _b = __read(_a, 3), index = _b[0], value = _b[1], textOrOptions = _b[2];
            return [
                _this.toArrayIndex(index),
                value,
                textOrOptions,
            ];
        })
            .forEach(function (_a) {
            var _b, _c, _d, _e, _f, _g;
            var _h = __read(_a, 3), stringIndex = _h[0], value = _h[1], textOrOptions = _h[2];
            hasEmpty = true;
            var fingerOptions = SVGuitarChord.getFingerOptions(textOrOptions);
            var effectiveStrokeWidth = (_b = fingerOptions.strokeWidth) !== null && _b !== void 0 ? _b : strokeWidth;
            var effectiveStrokeColor = (_c = fingerOptions.strokeColor) !== null && _c !== void 0 ? _c : color;
            if (fingerOptions.text) {
                var textColor = (_e = (_d = fingerOptions.textColor) !== null && _d !== void 0 ? _d : _this.settings.color) !== null && _e !== void 0 ? _e : defaultSettings.color;
                var textSize = (_f = _this.settings.fingerTextSize) !== null && _f !== void 0 ? _f : defaultSettings.fingerTextSize;
                var fontFamily = (_g = _this.settings.fontFamily) !== null && _g !== void 0 ? _g : defaultSettings.fontFamily;
                var classNames = [ElementType.STRING_TEXT, "".concat(ElementType.STRING_TEXT, "-").concat(stringIndex)];
                var _j = _this.coordinates(stringXPositions[stringIndex], y + padding + size / 2), textX = _j.x, textY = _j.y;
                _this.renderer.text(fingerOptions.text, textX, textY, textSize, textColor, fontFamily, renderer_1.Alignment.MIDDLE, classNames, true);
            }
            if (value === exports.OPEN) {
                // draw an O
                var classNames = __spreadArray([
                    ElementType.OPEN_STRING,
                    "".concat(ElementType.OPEN_STRING, "-").concat(stringIndex)
                ], __read((fingerOptions.className ? [fingerOptions.className] : [])), false);
                var _k = _this.rectCoordinates(stringXPositions[stringIndex] - size / 2, y + padding, size, size), lineX1 = _k.x, lineY1 = _k.y;
                _this.renderer.circle(lineX1, lineY1, size, effectiveStrokeWidth, effectiveStrokeColor, undefined, classNames);
            }
            else {
                // draw an X
                var classNames = __spreadArray([
                    ElementType.SILENT_STRING,
                    "".concat(ElementType.SILENT_STRING, "-").concat(stringIndex)
                ], __read((fingerOptions.className ? [fingerOptions.className] : [])), false);
                var startX = stringXPositions[stringIndex] - size / 2;
                var endX = startX + size;
                var startY = y + padding;
                var endY = startY + size;
                var _l = _this.coordinates(startX, startY), line1X1 = _l.x, line1Y1 = _l.y;
                var _m = _this.coordinates(endX, endY), line1X2 = _m.x, line1Y2 = _m.y;
                _this.renderer.line(line1X1, line1Y1, line1X2, line1Y2, effectiveStrokeWidth, effectiveStrokeColor, classNames);
                var _o = _this.coordinates(startX, endY), line2X1 = _o.x, line2Y1 = _o.y;
                var _p = _this.coordinates(endX, startY), line2X2 = _p.x, line2Y2 = _p.y;
                _this.renderer.line(line2X1, line2Y1, line2X2, line2Y2, effectiveStrokeWidth, effectiveStrokeColor, classNames);
            }
        });
        if (hasEmpty || this.settings.fixedDiagramPosition) {
            return y + size + 2 * padding;
        }
        // add space for the arc barre chord between the title and the diagram
        // in case there are no empty string indicators
        var barreChordStyle = (_d = this.settings.barreChordStyle) !== null && _d !== void 0 ? _d : defaultSettings.barreChordStyle;
        var addSpaceForArcBarreChord = this.chordInternal.barres.some(function (barre) { return barre.fret === 1; }) &&
            ((_f = (_e = this.chordInternal.barres[0]) === null || _e === void 0 ? void 0 : _e.style) !== null && _f !== void 0 ? _f : barreChordStyle) === BarreChordStyle.ARC;
        var barreChordSpace = addSpaceForArcBarreChord ? this.arcBarHeight() : 0;
        return y + padding + barreChordSpace;
    };
    SVGuitarChord.prototype.drawGrid = function (y) {
        var _this = this;
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
        var frets = this.numFrets();
        var fretSize = (_a = this.settings.fretSize) !== null && _a !== void 0 ? _a : defaultSettings.fretSize;
        var relativeFingerSize = (_b = this.settings.fingerSize) !== null && _b !== void 0 ? _b : defaultSettings.fingerSize;
        var stringXPositions = this.stringXPos();
        var fretYPositions = this.fretLinesYPos(y);
        var stringSpacing = this.stringSpacing();
        var fretSpacing = stringSpacing * fretSize;
        var height = fretSpacing * frets;
        var startX = stringXPositions[0];
        var endX = stringXPositions[stringXPositions.length - 1];
        var fingerSize = relativeFingerSize * stringSpacing;
        var fingerColor = (_d = (_c = this.settings.fingerColor) !== null && _c !== void 0 ? _c : this.settings.color) !== null && _d !== void 0 ? _d : defaultSettings.color;
        var fretColor = (_f = (_e = this.settings.fretColor) !== null && _e !== void 0 ? _e : this.settings.color) !== null && _f !== void 0 ? _f : defaultSettings.color;
        var barreChordRadius = (_g = this.settings.barreChordRadius) !== null && _g !== void 0 ? _g : defaultSettings.barreChordRadius;
        var strokeWidth = this.strokeWidth();
        var fontFamily = (_h = this.settings.fontFamily) !== null && _h !== void 0 ? _h : defaultSettings.fontFamily;
        var fingerTextColor = (_j = this.settings.fingerTextColor) !== null && _j !== void 0 ? _j : defaultSettings.fingerTextColor;
        var fingerTextSize = (_k = this.settings.fingerTextSize) !== null && _k !== void 0 ? _k : defaultSettings.fingerTextSize;
        // draw frets
        fretYPositions.forEach(function (fretY, i) {
            var classNames = [ElementType.FRET, "".concat(ElementType.FRET, "-").concat(i)];
            var _a = _this.coordinates(startX, fretY), lineX1 = _a.x, lineY1 = _a.y;
            var _b = _this.coordinates(endX, fretY), lineX2 = _b.x, lineY2 = _b.y;
            _this.renderer.line(lineX1, lineY1, lineX2, lineY2, strokeWidth, fretColor, classNames);
        });
        // draw strings
        stringXPositions.forEach(function (stringX, i) {
            var classNames = [ElementType.STRING, "".concat(ElementType.STRING, "-").concat(i)];
            var _a = _this.coordinates(stringX, y), lineX1 = _a.x, lineY1 = _a.y;
            var _b = _this.coordinates(stringX, y + height + strokeWidth / 2), lineX2 = _b.x, lineY2 = _b.y;
            _this.renderer.line(lineX1, lineY1, lineX2, lineY2, strokeWidth, fretColor, classNames);
        });
        // draw barre chords
        this.chordInternal.barres.forEach(function (_a) {
            var _b, _c, _d, _e, _f;
            var fret = _a.fret, fromString = _a.fromString, toString = _a.toString, style = _a.style, text = _a.text, color = _a.color, textColor = _a.textColor, strokeColor = _a.strokeColor, className = _a.className, individualBarreChordStrokeWidth = _a.strokeWidth;
            var barreCenterY = fretYPositions[fret - 1] - strokeWidth / 4 - fretSpacing / 2;
            var fromStringX = stringXPositions[_this.toArrayIndex(fromString)];
            var distance = Math.abs(toString - fromString) * stringSpacing;
            var barreChordStrokeColor = (_d = (_c = (_b = strokeColor !== null && strokeColor !== void 0 ? strokeColor : _this.settings.barreChordStrokeColor) !== null && _b !== void 0 ? _b : _this.settings.fingerColor) !== null && _c !== void 0 ? _c : _this.settings.color) !== null && _d !== void 0 ? _d : defaultSettings.color;
            var barreChordStrokeWidth = (_e = individualBarreChordStrokeWidth !== null && individualBarreChordStrokeWidth !== void 0 ? individualBarreChordStrokeWidth : _this.settings.barreChordStrokeWidth) !== null && _e !== void 0 ? _e : defaultSettings.barreChordStrokeWidth;
            var barreChordStyle = (_f = style !== null && style !== void 0 ? style : _this.settings.barreChordStyle) !== null && _f !== void 0 ? _f : defaultSettings.barreChordStyle;
            var classNames = __spreadArray([
                ElementType.BARRE,
                "".concat(ElementType.BARRE, "-").concat(barreChordStyle),
                "".concat(ElementType.BARRE, "-fret-").concat(fret - 1)
            ], __read((className ? [className] : [])), false);
            if (barreChordStyle == BarreChordStyle.RECTANGLE) {
                var barreWidth = distance + stringSpacing / 2;
                var _g = _this.rectCoordinates(fromStringX - stringSpacing / 4, barreCenterY - fingerSize / 2, barreWidth, fingerSize), rectX = _g.x, rectY = _g.y, rectHeight = _g.height, rectWidth = _g.width;
                _this.renderer.rect(rectX, rectY, rectWidth, rectHeight, barreChordStrokeWidth, barreChordStrokeColor, classNames, color !== null && color !== void 0 ? color : fingerColor, fingerSize * barreChordRadius);
            }
            else if (barreChordStyle == BarreChordStyle.ARC) {
                var barreWidth = distance;
                var barreHeight = _this.arcBarHeight();
                var fretStroke = fret === 1 ? _this.topFretSize() : 0;
                var barreYStart = barreCenterY - fretSpacing / 2 - barreHeight - fretStroke;
                var _h = _this.rectCoordinates(fromStringX, barreYStart, barreWidth, barreHeight), rectX = _h.x, rectY = _h.y, rectHeight = _h.height, rectWidth = _h.width;
                _this.renderer.arc(rectX, rectY, rectWidth, rectHeight, _this.arcDirection(), barreChordStrokeWidth, barreChordStrokeColor, classNames, color !== null && color !== void 0 ? color : fingerColor);
            }
            else {
                throw new Error("Invalid barre chord style ".concat(_this.settings.barreChordStyle));
            }
            // draw text on the barre chord
            if (text) {
                var textClassNames = [ElementType.BARRE_TEXT, "".concat(ElementType.BARRE_TEXT, "-").concat(fret)];
                var _j = _this.coordinates(fromStringX + distance / 2, barreCenterY), textX = _j.x, textY = _j.y;
                _this.renderer.text(text, textX, textY, fingerTextSize, textColor !== null && textColor !== void 0 ? textColor : fingerTextColor, fontFamily, renderer_1.Alignment.MIDDLE, textClassNames, true);
            }
        });
        // draw fingers
        this.chordInternal.fingers
            .filter(function (_a) {
            var _b = __read(_a, 2), value = _b[1];
            return value !== exports.SILENT && value !== exports.OPEN;
        })
            .map(function (_a) {
            var _b = __read(_a, 3), stringIndex = _b[0], fretIndex = _b[1], text = _b[2];
            return [
                _this.toArrayIndex(stringIndex),
                fretIndex,
                text,
            ];
        })
            .forEach(function (_a) {
            var _b = __read(_a, 3), stringIndex = _b[0], fretIndex = _b[1], textOrOptions = _b[2];
            var fingerCenterX = startX + stringIndex * stringSpacing;
            var fingerCenterY = y + fretIndex * fretSpacing - fretSpacing / 2;
            var fingerOptions = SVGuitarChord.getFingerOptions(textOrOptions);
            var classNames = __spreadArray([
                ElementType.FINGER,
                "".concat(ElementType.FINGER, "-string-").concat(stringIndex),
                "".concat(ElementType.FINGER, "-fret-").concat(fretIndex - 1),
                "".concat(ElementType.FINGER, "-string-").concat(stringIndex, "-fret-").concat(fretIndex - 1)
            ], __read((fingerOptions.className ? [fingerOptions.className] : [])), false);
            _this.drawFinger(fingerCenterX, fingerCenterY, fingerSize, fingerColor, fingerTextSize, fontFamily, fingerOptions, classNames);
        });
        if ((_l = this.settings.showFretMarkers) !== null && _l !== void 0 ? _l : defaultSettings.showFretMarkers) {
            (_m = this.settings.fretMarkers) === null || _m === void 0 ? void 0 : _m.forEach(function (fretMarker) {
                var _a, _b, _c, _d, _e;
                var fretMarkerOptions = (typeof fretMarker == 'number'
                    ? {
                        fret: fretMarker,
                    }
                    : fretMarker);
                if (fretMarkerOptions.fret >= _this.numFrets()) {
                    // don't draw fret markers outside the chord diagram
                    return;
                }
                var fretMarkerIndex = fretMarkerOptions.fret;
                var fretMarkerCenterX = constants_1.constants.width / 2;
                var fretMarkerCenterY = y + (fretMarkerIndex + 1) * fretSpacing - fretSpacing / 2;
                var fretMarkerSize = (_a = _this.settings.fretMarkerSize) !== null && _a !== void 0 ? _a : defaultSettings.fretMarkerSize;
                var fretMarkerColor = (_b = _this.settings.fretMarkerColor) !== null && _b !== void 0 ? _b : defaultSettings.fretMarkerColor;
                var classNames = __spreadArray([
                    ElementType.FRET_MARKER,
                    "".concat(ElementType.FRET_MARKER, "-fret-").concat(fretMarkerIndex)
                ], __read(((_c = fretMarkerOptions.className) !== null && _c !== void 0 ? _c : [])), false);
                if ('double' in fretMarkerOptions) {
                    _this.stringSpacing();
                    var doubleFretMarkerDistance = (_e = (_d = fretMarkerOptions.distance) !== null && _d !== void 0 ? _d : _this.settings.doubleFretMarkerDistance) !== null && _e !== void 0 ? _e : defaultSettings.doubleFretMarkerDistance;
                    var neckWidth = (_this.numStrings() - 1) * _this.stringSpacing();
                    var fretMarkerDistanceFromCenter = (neckWidth * doubleFretMarkerDistance) / 2;
                    _this.drawFretMarker(fretMarkerCenterX - fretMarkerDistanceFromCenter, fretMarkerCenterY, fretMarkerSize, fretMarkerColor, fretMarker, classNames);
                    _this.drawFretMarker(fretMarkerCenterX + fretMarkerDistanceFromCenter, fretMarkerCenterY, fretMarkerSize, fretMarkerColor, fretMarker, classNames);
                }
                else {
                    _this.drawFretMarker(fretMarkerCenterX, fretMarkerCenterY, fretMarkerSize, fretMarkerColor, fretMarker, classNames);
                }
            });
        }
        return y + height;
    };
    SVGuitarChord.prototype.drawFretMarker = function (x, y, size, color, fretMarketOptions, classNames) {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        var markerOptions = typeof fretMarketOptions === 'number' ? { fret: fretMarketOptions } : fretMarketOptions;
        var shape = (_a = markerOptions.shape) !== null && _a !== void 0 ? _a : defaultSettings.fretMarkerShape;
        var fretMarkerColor = (_c = (_b = markerOptions.color) !== null && _b !== void 0 ? _b : this.settings.fretMarkerColor) !== null && _c !== void 0 ? _c : defaultSettings.fretMarkerColor;
        var fretMarkerStrokeColor = (_e = (_d = markerOptions.strokeColor) !== null && _d !== void 0 ? _d : this.settings.fretMarkerStrokeColor) !== null && _e !== void 0 ? _e : color;
        var fretMarkerStrokeWidth = (_g = (_f = markerOptions.strokeWidth) !== null && _f !== void 0 ? _f : this.settings.fretMarkerStrokeWidth) !== null && _g !== void 0 ? _g : 0;
        var fretMarkerSize = this.stringSpacing() * ((_h = markerOptions.size) !== null && _h !== void 0 ? _h : size);
        var startX = x - fretMarkerSize / 2;
        var startY = y - fretMarkerSize / 2;
        var classNamesWithShape = __spreadArray(__spreadArray([], __read(classNames), false), ["".concat(ElementType.FRET_MARKER, "-").concat(shape)], false);
        var _j = this.rectCoordinates(startX, startY, fretMarkerSize, fretMarkerSize), x0 = _j.x, y0 = _j.y;
        this.drawShape(shape, x0, y0, fretMarkerSize, fretMarkerStrokeWidth, fretMarkerStrokeColor, fretMarkerColor !== null && fretMarkerColor !== void 0 ? fretMarkerColor : color, classNamesWithShape);
    };
    SVGuitarChord.prototype.drawFinger = function (x, y, size, color, textSize, fontFamily, fingerOptions, classNames) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
        var shape = (_a = fingerOptions.shape) !== null && _a !== void 0 ? _a : defaultSettings.shape;
        var fingerTextColor = (_c = (_b = fingerOptions.textColor) !== null && _b !== void 0 ? _b : this.settings.fingerTextColor) !== null && _c !== void 0 ? _c : defaultSettings.fingerTextColor;
        var fingerStrokeColor = (_g = (_f = (_e = (_d = fingerOptions.strokeColor) !== null && _d !== void 0 ? _d : this.settings.fingerStrokeColor) !== null && _e !== void 0 ? _e : this.settings.fingerColor) !== null && _f !== void 0 ? _f : this.settings.color) !== null && _g !== void 0 ? _g : defaultSettings.color;
        var fingerStrokeWidth = (_j = (_h = fingerOptions.strokeWidth) !== null && _h !== void 0 ? _h : this.settings.fingerStrokeWidth) !== null && _j !== void 0 ? _j : defaultSettings.fingerStrokeWidth;
        var startX = x - size / 2;
        var startY = y - size / 2;
        var classNamesWithShape = __spreadArray(__spreadArray([], __read(classNames), false), ["".concat(ElementType.FINGER, "-").concat(shape)], false);
        var _m = this.rectCoordinates(startX, startY, size, size), x0 = _m.x, y0 = _m.y;
        this.drawShape(shape, x0, y0, size, fingerStrokeWidth, fingerStrokeColor, (_k = fingerOptions.color) !== null && _k !== void 0 ? _k : color, classNamesWithShape);
        // draw text on the finger
        var textClassNames = __spreadArray(__spreadArray([], __read(classNames), false), ["".concat(ElementType.FINGER, "-text")], false);
        if (fingerOptions.text) {
            var _o = this.coordinates(x, y), textX = _o.x, textY = _o.y;
            this.renderer.text(fingerOptions.text, textX, textY, textSize, (_l = fingerOptions.textColor) !== null && _l !== void 0 ? _l : fingerTextColor, fontFamily, renderer_1.Alignment.MIDDLE, textClassNames, true);
        }
    };
    SVGuitarChord.prototype.drawShape = function (shape, x, y, size, strokeWidth, strokeColor, fillColor, classNames) {
        switch (shape) {
            case Shape.CIRCLE:
                this.renderer.circle(x, y, size, strokeWidth, strokeColor, fillColor, classNames);
                break;
            case Shape.SQUARE:
                this.renderer.rect(x, y, size, size, strokeWidth, strokeColor, classNames, fillColor);
                break;
            case Shape.TRIANGLE:
                this.renderer.triangle(x, y, size, strokeWidth, strokeColor, classNames, fillColor);
                break;
            case Shape.PENTAGON:
                this.renderer.pentagon(x, y, size, strokeWidth, strokeColor, fillColor, classNames);
                break;
            default:
                throw new Error("Invalid shape \"".concat(shape, "\". Valid shapes are: ").concat(Object.values(Shape)
                    .map(function (val) { return "\"".concat(val, "\""); })
                    .join(', '), "."));
        }
    };
    SVGuitarChord.prototype.drawTitle = function (size) {
        var _a, _b, _c, _d, _e;
        var color = (_a = this.settings.color) !== null && _a !== void 0 ? _a : defaultSettings.color;
        var titleBottomMargin = (_b = this.settings.titleBottomMargin) !== null && _b !== void 0 ? _b : defaultSettings.titleBottomMargin;
        var fontFamily = (_c = this.settings.fontFamily) !== null && _c !== void 0 ? _c : defaultSettings.fontFamily;
        // This is somewhat of a hack to get a steady diagram position: If no title is defined we initially
        // render an 'X' and later remove it again. That way we get the same y as if there was a title. I tried
        // just rendering a space but that doesn't work.
        var title = (_e = (_d = this.chordInternal.title) !== null && _d !== void 0 ? _d : this.settings.title) !== null && _e !== void 0 ? _e : (this.settings.fixedDiagramPosition ? 'X' : '');
        // draw the title
        if (this.orientation === Orientation.vertical) {
            var _f = this.renderer.text(title, constants_1.constants.width / 2, 5, size, color, fontFamily, renderer_1.Alignment.MIDDLE, ElementType.TITLE), x = _f.x, y = _f.y, width_1 = _f.width, height = _f.height, remove_1 = _f.remove;
            // check if the title fits. If not, try with a smaller size
            if (x < -0.0001) {
                remove_1();
                // try again with smaller font
                return this.drawTitle(size * (constants_1.constants.width / width_1) * 0.97);
            }
            if (!this.settings.title && this.settings.fixedDiagramPosition) {
                remove_1();
            }
            return y + height + titleBottomMargin;
        }
        // render temporary text to get the height of the title
        var _g = this.renderer.text(title, 0, 0, size, color, fontFamily, renderer_1.Alignment.LEFT, ElementType.TITLE), removeTempText = _g.remove, width = _g.width;
        removeTempText();
        var _h = this.rectCoordinates(constants_1.constants.width / 2, 5, 0, 0), textX = _h.x, textY = _h.y;
        var remove = this.renderer.text(title, textX, textY, size, color, fontFamily, this.isMirrored ? renderer_1.Alignment.RIGHT : renderer_1.Alignment.LEFT, ElementType.TITLE, true).remove;
        if (!this.settings.title && this.settings.fixedDiagramPosition) {
            remove();
        }
        return width + titleBottomMargin;
    };
    /**
     * Export the current chord diagram as an SVG string. Call this after {@link draw}.
     *
     * The returned string is a standalone `<svg>` document (including the `xmlns` attribute), so it
     * can be written directly to a `.svg` file. This works both in the browser and in a headless
     * environment (see the constructor documentation).
     */
    SVGuitarChord.prototype.toSvg = function () {
        return this.renderer.toSvgString();
    };
    SVGuitarChord.prototype.clear = function () {
        this.renderer.clear();
    };
    /**
     * Completely remove the diagram from the DOM
     */
    SVGuitarChord.prototype.remove = function () {
        delete this.fontsLoading;
        this.renderer.remove();
    };
    /**
     * Helper method to get an options object from the 3rd array value for a finger, that can either
     * be undefined, a string or and options object. This method will return an options object in
     * any case, so it's easier to work with this third value.
     *
     * @param textOrOptions
     */
    SVGuitarChord.getFingerOptions = function (textOrOptions) {
        if (!textOrOptions) {
            return {};
        }
        if (typeof textOrOptions === 'string') {
            return {
                text: textOrOptions,
            };
        }
        return textOrOptions;
    };
    /**
     * rotates x value if orientation is horizontal
     *
     * @param x x in vertical orientation
     * @param y y in vertical orientation
     * @returns
     */
    SVGuitarChord.prototype.x = function (x, y) {
        var rotatedX = this.orientation === Orientation.vertical ? x : y;
        return this.mirrorWidth === undefined ? rotatedX : this.mirrorWidth - rotatedX;
    };
    Object.defineProperty(SVGuitarChord.prototype, "isMirrored", {
        /**
         * whether the diagram is mirrored because it's drawn for left-handed players
         */
        get: function () {
            return this.mirrorWidth !== undefined;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * rotates y value if orientation is horizontal
     *
     * @param x x in vertical orientation
     * @param y y in vertical orientation
     * @returns
     */
    SVGuitarChord.prototype.y = function (x, y) {
        return this.orientation === Orientation.vertical ? y : Math.abs(x - constants_1.constants.width);
    };
    /**
     * rotates coordinates if orientation is horizontal
     *
     * @param x x in vertical orientation
     * @param y y in vertical orientation
     * @returns
     */
    SVGuitarChord.prototype.coordinates = function (x, y) {
        return {
            x: this.x(x, y),
            y: this.y(x, y),
        };
    };
    /**
     * rotates coordinates of a rectangle if orientation is horizontal
     *
     * @param x x in vertical orientation
     * @param y y in vertical orientation
     * @param width width in vertical orientation
     * @param height height in vertical orientation
     * @returns
     */
    SVGuitarChord.prototype.rectCoordinates = function (x, y, width, height) {
        var rotatedWidth = this.width(width, height);
        return {
            x: this.x(x, y) - (this.isMirrored ? rotatedWidth : 0),
            y: this.orientation === Orientation.vertical ? y : this.y(x, y) - width,
            width: rotatedWidth,
            height: this.height(height, width),
        };
    };
    /**
     * The direction in which arc barre chords bulge: always towards the nut
     */
    SVGuitarChord.prototype.arcDirection = function () {
        if (this.orientation === Orientation.vertical) {
            return renderer_2.ArcDirection.UP;
        }
        return this.isMirrored ? renderer_2.ArcDirection.RIGHT : renderer_2.ArcDirection.LEFT;
    };
    /**
     * The fret label position in the final diagram. A vertical left-handed diagram is mirrored, so
     * the fret label is on the opposite side.
     */
    SVGuitarChord.prototype.effectiveFretLabelPosition = function () {
        var _a;
        var fretLabelPosition = (_a = this.settings.fretLabelPosition) !== null && _a !== void 0 ? _a : defaultSettings.fretLabelPosition;
        if (this.orientation === Orientation.horizontal || !this.isMirrored) {
            return fretLabelPosition;
        }
        return fretLabelPosition === FretLabelPosition.RIGHT
            ? FretLabelPosition.LEFT
            : FretLabelPosition.RIGHT;
    };
    /**
     * rotates height if orientation is horizontal
     *
     * @param height_ height in vertical orientation
     * @param width width in vertical orientation
     * @returns
     */
    SVGuitarChord.prototype.height = function (height_, width) {
        return this.orientation === Orientation.vertical ? height_ : width;
    };
    /**
     * rotates width if orientation is horizontal
     *
     * @param width_ width in vertical orientation
     * @param height height in vertical orientation
     * @returns
     */
    SVGuitarChord.prototype.width = function (width_, height) {
        return this.orientation === Orientation.horizontal ? height : width_;
    };
    Object.defineProperty(SVGuitarChord.prototype, "orientation", {
        get: function () {
            var _a;
            return (_a = this.settings.orientation) !== null && _a !== void 0 ? _a : defaultSettings.orientation;
        },
        enumerable: false,
        configurable: true
    });
    SVGuitarChord.plugins = [];
    return SVGuitarChord;
}());
exports.SVGuitarChord = SVGuitarChord;
//# sourceMappingURL=svguitar.js.map