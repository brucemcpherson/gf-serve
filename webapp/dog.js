import '@mcpher/gas-fakes';

export const doGet = (e) => {
  return HtmlService.createHtmlOutput('<p>hello from doGet</p>')
    .setTitle('Hello World');
};

export const doPost = (e) => {
  return HtmlService.createHtmlOutput("<p>Posted: " + e.postData.getDataAsString() + "</p>");
};


