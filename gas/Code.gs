/**
 * ระบบสร้างใบประกาศนียบัตรออนไลน์ อบต.ไม้เค็ด (E-Certificate Generator)
 * Google Apps Script Web App
 * © 2026 Power By น.ส.กันธิมา พุ่มเพ็ชร์ นักทรัพยากรบุคคลชำนาญการ
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('ระบบสร้างใบประกาศนียบัตรออนไลน์ อบต.ไม้เค็ด')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .setSandboxMode(HtmlService.SandboxMode.IFRAME);
}
