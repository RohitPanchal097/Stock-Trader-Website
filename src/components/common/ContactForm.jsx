function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);
  const timestamp = new Date();

  // Add headers if they don't exist
  if (sheet.getLastRow() === 0) {
    const headers = ["Timestamp", ...Object.keys(data)];
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  }

  // Prepare row data
  const rowData = [timestamp, ...Object.values(data)];

  // Append data to sheet
  sheet.appendRow(rowData);

  return ContentService.createTextOutput(
    JSON.stringify({
      status: "success",
      message: "Data saved successfully",
    })
  ).setMimeType(ContentService.MimeType.JSON);
}
