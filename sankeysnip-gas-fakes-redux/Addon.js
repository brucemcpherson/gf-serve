'use strict';
/**
 * Adds a custom menu with items to show the sidebar and dialog.
 *
 * @param {Object} e The event parameter for a simple onOpen trigger.
 */

function onOpen(e) {
  // when testing to a container bound it can be easier to start off testing as a menu instead of all the addon stuff
  const TESTASMENU  = true
  const ui = SpreadsheetApp.getUi()
  let menu = null
    if (TESTASMENU) {
      menu = ui.createMenu('Sankey Snip')
    } else {
      menu = ui.createAddonMenu()
    }
      menu.addItem('Create Sankey Chart', 'showSankeySnip')
      .addToUi();
}

/**
 * Runs when the add-on is installed; calls onOpen() to ensure menu creation and
 * any other initializion work is done immediately.
 *
 * @param {Object} e The event parameter for a simple onInstall trigger.
 */
function onInstall(e) {
  onOpen(e);
}


/**
 * Opens a sidebar. 
 */
export function showSankeySnip() {

  var ui = HtmlService.createTemplateFromFile('index.html')
      .evaluate()
      .setSandboxMode(HtmlService.SandboxMode.IFRAME)
      .setTitle('Sankey Snip');
  
  SpreadsheetApp.getUi().showSidebar(ui);
  // IMPORTANT - we need to return the ui 
  return ui
}



