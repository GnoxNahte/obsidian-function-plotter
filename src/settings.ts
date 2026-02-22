import {App, PluginSettingTab, Setting, SettingGroup} from "obsidian";
import MyPlugin from "./main";

export interface FunctionPlotterSettings {
	codeblockKeyword: string;
}

export const DEFAULT_SETTINGS: FunctionPlotterSettings = {
	codeblockKeyword: 'function-plotter'
}

export class FunctionPlotterSettingsTab extends PluginSettingTab {
	plugin: MyPlugin;

	constructor(app: App, plugin: MyPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const {containerEl} = this;
        const settings = this.plugin.settings;

		containerEl.empty();
		
		const generalGroup = new SettingGroup(containerEl);
		generalGroup.addSetting((setting: Setting) => {
			setting
                .setName("Codeblock keyword")
                .addText(text => text
                    .setValue(settings.codeblockKeyword)
                    .setPlaceholder(DEFAULT_SETTINGS.codeblockKeyword)
                    .onChange(async (value) => {
                        settings.codeblockKeyword = value.trim();
                        await this.plugin.saveSettings();
                    })
                )
		})
	}
}
