import { App, Modal } from "obsidian";

export class FunctionPlotterModal extends Modal {
    constructor(app: App) {
        super(app);
    }

    onOpen() {
        let {contentEl} = this;
        this.titleEl.createDiv({text: "Function plotter"});
        contentEl.setText('Woah!');
    }

    onClose() {
        const {contentEl} = this;
        contentEl.empty();
    }
}
