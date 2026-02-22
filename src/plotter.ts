import FunctionPlotterPlugin from "main";
import { MarkdownPostProcessorContext } from "obsidian";

export function loadGraph(plugin: FunctionPlotterPlugin, source: string, containerEl: HTMLElement, ctx: MarkdownPostProcessorContext) {
    containerEl.createEl('p', {text: "Hello world!"});
}
