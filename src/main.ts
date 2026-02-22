import {Editor, MarkdownView, Plugin} from 'obsidian';
import {DEFAULT_SETTINGS, FunctionPlotterSettings, FunctionPlotterSettingsTab} from "./settings";
import { FunctionPlotterModal } from "./modal"
import { loadGraph } from 'plotter';
// Remember to rename these classes and interfaces!

export default class FunctionPlotterPlugin extends Plugin {
	settings: FunctionPlotterSettings;

	async onload() {
		await this.loadSettings();

		this.addCommand({
			id: 'plot-graph',
			name: 'Plot graph',
			callback: () => {
				new FunctionPlotterModal(this.app).open();
			}
		});

		this.registerMarkdownCodeBlockProcessor(
			this.settings.codeblockKeyword, 
			(src, el, ctx) => loadGraph(this, src, el, ctx)
		);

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
