'use strict';

const fs = require('fs');
const path = require('path');
const themes = require('./themes');

const xmlTemplate = fs.readFileSync(path.join(__dirname, './theme.xml')).toString('utf8');
const themeList = Object.keys(themes);

function toColorTheme(vars) {
    return {
        '$schema': 'vscode://schemas/color-theme',
        name: `DuoTone Dark ${vars.NAME}`,
        type: 'dark',
        colors: {
            'sideBar.background': vars.BACKGROUND,
            'sideBar.foreground': vars.UNO2,
            'sideBar.border': vars.UNO5,
            'sideBar.dropBackground': vars.SELECTION,
            'sideBarTitle.foreground': vars.UNO1,
            'sideBarSectionHeader.background': vars.LINE_HIGHLIGHT,
            'sideBarSectionHeader.foreground': vars.UNO2,
            'sideBarSectionHeader.border': vars.UNO5,

            'activityBar.background': vars.LINE_HIGHLIGHT,
            'activityBar.dropBorder': vars.DUO1,
            'activityBar.foreground': vars.DUO1,
            'activityBar.inactiveForeground': vars.UNO4,
            'activityBar.border': vars.UNO5,
            'activityBarBadge.background': vars.DUO2,
            'activityBarBadge.foreground': vars.BACKGROUND,
            'activityBar.activeBorder': vars.DUO1,
            'activityBar.activeBackground': vars.SELECTION,

            'statusBar.background': vars.UNO5,
            'statusBar.foreground': vars.UNO1,
            'statusBar.border': vars.LINE_HIGHLIGHT,
            'statusBar.debuggingBackground': vars.DUO2,
            'statusBar.debuggingForeground': vars.UNO1,
            'statusBar.noFolderBackground': vars.UNO4,
            'statusBarItem.activeBackground': vars.SELECTION,
            'statusBarItem.hoverBackground': vars.LINE_HIGHLIGHT,
            'statusBarItem.prominentBackground': vars.DUO3,
            'statusBarItem.remoteBackground': vars.DUO1,
            'statusBarItem.remoteForeground': vars.BACKGROUND
        },
        tokenColors: `./${vars.NAME}.tmTheme`
    };
}

themeList.forEach(themeName => {
    const vars = themes[themeName];
    let template = xmlTemplate;

    for (let prop in vars) {
        template = template.replace(new RegExp(`__${prop}__`, 'g'), vars[prop]);
    }
    
    fs.writeFileSync(path.join(__dirname, '../themes/', `${themeName}.tmTheme`), template);

    const colorTheme = toColorTheme(vars);
    fs.writeFileSync(
        path.join(__dirname, '../themes/', `${themeName}-color-theme.json`),
        `${JSON.stringify(colorTheme, null, 2)}\n`
    );
});

console.log('Done writing themes');
