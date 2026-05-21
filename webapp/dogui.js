import '@mcpher/gas-fakes';

// Test SpreadsheetApp.getUi() dialog framing
export const stuff = (e) => {
  // Bind to the specific test spreadsheet
  const ssId = "1h9IGIShgVBVUrUjjawk5MaCEQte_7t32XeEP1Z5jXKQ";
  const ss = SpreadsheetApp.openById(ssId);
  SpreadsheetApp.setActiveSpreadsheet(ss);

  // Create our HTML content
  const html = HtmlService.createTemplateFromFile('html/dogindex').evaluate();
  SpreadsheetApp.getUi().showSidebar(html.setTitle('My Custom Sidebar'));

  // gas-fakes serve expects doGet to return the HtmlOutput
  return html;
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
