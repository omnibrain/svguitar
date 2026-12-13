import { QuerySelector } from '@svgdotjs/svg.js';
import { Alignment, ArcDirection, GraphcisElement, Renderer, TextSegment } from '../renderer';
export declare class SvgJsRenderer extends Renderer {
    private svg;
    private backgroundElement?;
    constructor(container?: QuerySelector | HTMLElement);
    title(title: string): void;
    line(fromX: number, fromY: number, toX: number, toY: number, strokeWidth: number, color: string, classes?: string | string[]): void;
    size(width: number, height: number, x?: number, y?: number): void;
    clear(): void;
    remove(): void;
    toSvgString(): string;
    background(color: string): void;
    text(text: string | TextSegment[], x: number, y: number, fontSize: number, color: string, fontFamily: string, alignment: Alignment, classes?: string | string[], plain?: boolean): GraphcisElement;
    private segmentText;
    circle(x: number, y: number, diameter: number, strokeWidth: number, strokeColor: string, fill?: string, classes?: string | string[]): GraphcisElement;
    rect(x: number, y: number, width: number, height: number, strokeWidth: number, strokeColor: string, classes?: string | string[], fill?: string, radius?: number): GraphcisElement;
    triangle(x: number, y: number, size: number, strokeWidth: number, strokeColor: string, classes?: string | string[], fill?: string | undefined): GraphcisElement;
    pentagon(x: number, y: number, size: number, strokeWidth: number, strokeColor: string, fill: string, classes?: string | string[]): GraphcisElement;
    private ngon;
    private static boxToElement;
    arc(x: number, y: number, width: number, height: number, direction: ArcDirection, strokeWidth: number, strokeColor: string, classes?: string | string[], fill?: string): GraphcisElement;
}
export default SvgJsRenderer;
