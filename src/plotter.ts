import FunctionPlotterPlugin from "main";
import { MarkdownPostProcessorContext } from "obsidian";
import functionPlot from "function-plot";

export function loadGraph(plugin: FunctionPlotterPlugin, source: string, containerEl: HTMLElement, ctx: MarkdownPostProcessorContext) {
  containerEl.createDiv({text: "Hello world"});
  functionPlot({
      target: containerEl,
      width: 800,
      height: 500,
      yAxis: { domain: [-1, 9] },
      grid: true,
      data: [
        {
          fn: "x^2",
          derivative: {
            fn: "2 * x",
            updateOnMouseMove: true
          }
        }
      ]
    });
}
