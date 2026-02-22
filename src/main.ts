import {Editor, MarkdownView, Plugin} from 'obsidian';
import {DEFAULT_SETTINGS, FunctionPlotterSettings, FunctionPlotterSettingsTab} from "./settings";
import { FunctionPlotterModal } from "./modal"
// Remember to rename these classes and interfaces!

export default class FunctionPlotter extends Plugin {
	settings: FunctionPlotterSettings;

	async onload() {
		await this.loadSettings();

		// This adds a simple command that can be triggered anywhere
		this.addCommand({
			id: 'plot-graph',
			name: 'Plot graph',
			callback: () => {
				new FunctionPlotterModal(this.app).open();
			}
		});
		// This adds an editor command that can perform some operation on the current editor instance
		this.addCommand({
			id: 'replace-selected',
			name: 'Replace selected content',
			editorCallback: (editor: Editor, view: MarkdownView) => {
				editor.replaceSelection('Sample editor command');
			}
		});

		// This adds a settings tab so the user can configure various aspects of the plugin
		this.addSettingTab(new FunctionPlotterSettingsTab(this.app, this));
	}

	onunload() {
	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData() as Partial<FunctionPlotterSettings>);
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}
