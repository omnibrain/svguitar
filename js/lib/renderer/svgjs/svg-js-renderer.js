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
Object.defineProperty(exports, "__esModule", { value: true });
exports.SvgJsRenderer = void 0;
var svg_js_1 = require("@svgdotjs/svg.js");
var renderer_1 = require("../renderer");
var constants_1 = require("../../constants");
var SvgJsRenderer = /** @class */ (function (_super) {
    __extends(SvgJsRenderer, _super);
    function SvgJsRenderer(container) {
        var _this = _super.call(this, container) || this;
        // initialize the SVG
        var width = constants_1.constants.width;
        var height = 0;
        // When no container is given the SVG is kept detached from the DOM. It can still be rendered
        // and then exported via `toSvgString()`. This is the "headless" use case (e.g. generating SVG
        // files in a Node.js script). Text measurement still works because svg.js uses its own
        // internal helper element for that.
        _this.svg = container ? (0, svg_js_1.SVG)().addTo(container) : (0, svg_js_1.SVG)();
        _this.svg.attr('preserveAspectRatio', 'xMidYMid meet').viewbox(0, 0, width, height);
        return _this;
    }
    SvgJsRenderer.prototype.title = function (title) {
        this.svg.add(this.svg.element('title').words(title));
    };
    SvgJsRenderer.prototype.line = function (fromX, fromY, toX, toY, strokeWidth, color, classes) {
        this.svg
            .line(fromX, fromY, toX, toY)
            .stroke({ color: color, width: strokeWidth })
            .addClass(renderer_1.Renderer.toClassName(classes));
    };
    SvgJsRenderer.prototype.size = function (width, height, x, y) {
        var _a;
        if (x === void 0) { x = 0; }
        if (y === void 0) { y = 0; }
        this.svg.viewbox(x, y, width, height);
        (_a = this.backgroundElement) === null || _a === void 0 ? void 0 : _a.move(x, y);
    };
    SvgJsRenderer.prototype.clear = function () {
        this.svg.children().forEach(function (child) { return child.remove(); });
        delete this.backgroundElement;
    };
    SvgJsRenderer.prototype.remove = function () {
        this.svg.remove();
    };
    SvgJsRenderer.prototype.toSvgString = function () {
        var svg = this.svg.svg();
        // svg.js only adds the `xmlns` attribute automatically when the SVG is attached to a real
        // document. For the detached / headless case we add it here so the result is a valid
        // standalone SVG document.
        if (svg.includes('xmlns=')) {
            return svg;
        }
        return svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    };
    SvgJsRenderer.prototype.background = function (color) {
        this.backgroundElement = this.svg.rect().size('100%', '100%').fill(color);
    };
    SvgJsRenderer.prototype.text = function (text, x, y, fontSize, color, fontFamily, alignment, classes, plain) {
        var element;
        if (plain) {
            // create a text element centered at x,y. No SVG.js magic.
            element = (typeof text === 'string' ? this.svg.plain(text) : this.segmentText(text, fontSize))
                .attr({
                x: x,
                y: y,
            })
                .font({
                family: fontFamily,
                size: fontSize,
                anchor: alignment === renderer_1.Alignment.RIGHT ? 'end' : alignment,
                'dominant-baseline': 'central',
            })
                .fill(color)
                .addClass(renderer_1.Renderer.toClassName(classes));
        }
        else {
            // the font must be set before positioning because the vertical position is
            // derived from the text's bounding box, which changes with the font settings.
            // x is set as a raw attribute so that text-anchor aligns the text around it,
            // while y() places the top of the bounding box at the given position.
            element = (typeof text === 'string' ? this.svg.text(text) : this.segmentText(text, fontSize))
                .font({
                family: fontFamily,
                size: fontSize,
                anchor: alignment === renderer_1.Alignment.RIGHT ? 'end' : alignment,
            })
                .ax(String(x));
            element.y(y).fill(color).addClass(renderer_1.Renderer.toClassName(classes));
        }
        return SvgJsRenderer.boxToElement(element.bbox(), element.remove.bind(element));
    };
    SvgJsRenderer.prototype.segmentText = function (segments, fontSize) {
        return this.svg.text(function (add) {
            renderer_1.Renderer.textSpans(segments, fontSize).forEach(function (span) {
                add
                    .tspan(span.text)
                    .font({ size: span.fontSize })
                    .attr('dy', span.dy || null);
            });
        });
    };
    SvgJsRenderer.prototype.circle = function (x, y, diameter, strokeWidth, strokeColor, fill, classes) {
        var element = this.svg
            .circle(diameter)
            .move(x, y)
            .fill(fill || 'none')
            .stroke({
            color: strokeColor,
            width: strokeWidth,
        })
            .addClass(renderer_1.Renderer.toClassName(classes));
        return SvgJsRenderer.boxToElement(element.bbox(), element.remove.bind(element));
    };
    SvgJsRenderer.prototype.rect = function (x, y, width, height, strokeWidth, strokeColor, classes, fill, radius) {
        var element = this.svg
            .rect(width, height)
            .move(x, y)
            .fill(fill || 'none')
            .stroke({
            width: strokeWidth,
            color: strokeColor,
        })
            .radius(radius || 0)
            .addClass(renderer_1.Renderer.toClassName(classes));
        return SvgJsRenderer.boxToElement(element.bbox(), element.remove.bind(element));
    };
    SvgJsRenderer.prototype.triangle = function (x, y, size, strokeWidth, strokeColor, classes, fill) {
        var element = this.svg
            .path(renderer_1.Renderer.trianglePath(x, y, size))
            .move(x, y)
            .fill(fill || 'none')
            .stroke({
            width: strokeWidth,
            color: strokeColor,
        })
            .addClass(renderer_1.Renderer.toClassName(classes));
        return SvgJsRenderer.boxToElement(element.bbox(), element.remove.bind(element));
    };
    SvgJsRenderer.prototype.pentagon = function (x, y, size, strokeWidth, strokeColor, fill, classes) {
        return this.ngon(x, y, size, strokeWidth, strokeColor, fill, 5, classes);
    };
    SvgJsRenderer.prototype.ngon = function (x, y, size, strokeWidth, strokeColor, fill, edges, classes) {
        var element = this.svg
            .path(renderer_1.Renderer.ngonPath(x, y, size, edges))
            .move(x, y)
            .fill(fill || 'none')
            .stroke({
            width: strokeWidth,
            color: strokeColor,
        })
            .addClass(renderer_1.Renderer.toClassName(classes));
        return SvgJsRenderer.boxToElement(element.bbox(), element.remove.bind(element));
    };
    SvgJsRenderer.boxToElement = function (box, remove) {
        return {
            width: box.width,
            height: box.height,
            x: box.x,
            y: box.y,
            remove: remove,
        };
    };
    SvgJsRenderer.prototype.arc = function (x, y, width, height, direction, strokeWidth, strokeColor, classes, fill) {
        var path = renderer_1.Renderer.arcBarrePath(x, y, width, height, direction);
        var element = this.svg
            .path(path)
            .stroke({
            width: strokeWidth,
            color: strokeColor,
            linecap: 'round',
        })
            .fill({
            color: fill,
        })
            .addClass(renderer_1.Renderer.toClassName(classes));
        // this.rect(x, y, width, height, strokeWidth, strokeColor, classes, 'rgba(0, 0, 0, 0.2)') // TODO: remove rectangle
        return SvgJsRenderer.boxToElement(element.bbox(), element.remove.bind(element));
    };
    return SvgJsRenderer;
}(renderer_1.Renderer));
exports.SvgJsRenderer = SvgJsRenderer;
exports.default = SvgJsRenderer;
//# sourceMappingURL=svg-js-renderer.js.map