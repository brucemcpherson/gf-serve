import '@mcpher/gas-fakes';

// Test SpreadsheetApp.getUi() dialog framing
export const doGet = (e) => {
  // Bind to the specific test spreadsheet
  const ssId = "1h9IGIShgVBVUrUjjawk5MaCEQte_7t32XeEP1Z5jXKQ";
  const ss = SpreadsheetApp.openById(ssId);
  SpreadsheetApp.setActiveSpreadsheet(ss);

  // Create our HTML content
  const html = HtmlService.createTemplateFromFile('html/dogindex').evaluate();
  
  // Choose framing type via URL parameter: ?type=sidebar OR ?type=modal
  const type = e.parameter.type || 'modal';
  
  if (type === 'sidebar') {
    SpreadsheetApp.getUi().showSidebar(html.setTitle('My Custom Sidebar'));
  } else {
    // Modal dialog
    html.setWidth(600).setHeight(400); // Set initial dims
    SpreadsheetApp.getUi().showModalDialog(html, 'My Custom Modal Dialog');
  }

  // gas-fakes serve expects doGet to return the HtmlOutput
  return html;
};

export const doPost = (e) => {
  return HtmlService.createHtmlOutput("<b>Posted: " + e.postData.getDataAsString() + "</b>");
};



export function getSheetData(source) {
  LibHandlerApp.load()
  if (!source) {
    const active = SpreadsheetApp.getActiveSpreadsheet();
    source = {id: active.getId(), sheetName: active.getActiveSheet().getName()};
  }
  const result = bmPreFiddler.PreFiddler().getFiddler(source);
  return { data: result.getData(), source };
}
