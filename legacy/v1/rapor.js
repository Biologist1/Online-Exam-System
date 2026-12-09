function excelRaporunuDriveaKaydet() {

  try {

    // Öğrencilerin CLOSED durumunu görüp
    // cevaplarını göndermeleri için kısa süre bekle.
    Utilities.sleep(7000);

    SpreadsheetApp.flush();

    const kaynak =
      SpreadsheetApp.openById(SHEET_ID);

    const sonucSayfasi =
      kaynak.getSheetByName("Sonuclar");

    if (!sonucSayfasi) {
      console.log("Sonuclar sayfası bulunamadı.");
      return false;
    }

    const veriler =
      sonucSayfasi.getDataRange().getValues();

    if (veriler.length < 2) {
      console.log("Kaydedilecek sınav sonucu bulunmuyor.");
      return false;
    }


    // -------------------------------------------------
    // DRIVE'DA KLASÖRÜ BUL / YOKSA OLUŞTUR
    // -------------------------------------------------

    const klasorAdi =
      "Bilişim Sınav Sonuçları";

    const klasorler =
      DriveApp.getFoldersByName(klasorAdi);

    let klasor;

    if (klasorler.hasNext()) {
      klasor = klasorler.next();
    } else {
      klasor =
        DriveApp.createFolder(klasorAdi);
    }


    // -------------------------------------------------
    // GEÇİCİ GOOGLE SHEET OLUŞTUR
    // -------------------------------------------------

    const gecici =
      SpreadsheetApp.create(
        "Geçici Bilişim Sınav Sonuçları"
      );

    const sayfa =
      gecici.getSheets()[0];

    sayfa.setName("Sonuclar");

    sayfa
      .getRange(
        1,
        1,
        veriler.length,
        veriler[0].length
      )
      .setValues(veriler);

    sayfa.setFrozenRows(1);

    sayfa.autoResizeColumns(
      1,
      veriler[0].length
    );

    SpreadsheetApp.flush();


    // -------------------------------------------------
    // XLSX OLARAK DIŞA AKTAR
    // -------------------------------------------------

    const exportUrl =
      "https://docs.google.com/spreadsheets/d/"
      + gecici.getId()
      + "/export?format=xlsx";


    const response =
      UrlFetchApp.fetch(
        exportUrl,
        {
          headers: {
            Authorization:
              "Bearer " +
              ScriptApp.getOAuthToken()
          }
        }
      );


    const tarih =
      Utilities.formatDate(
        new Date(),
        Session.getScriptTimeZone(),
        "yyyy-MM-dd_HH-mm-ss"
      );


    const dosyaAdi =
      "Bilisim_Sinav_Sonuclari_"
      + tarih
      + ".xlsx";


    const excelBlob =
      response
        .getBlob()
        .setName(dosyaAdi);


    // -------------------------------------------------
    // DRIVE KLASÖRÜNE KAYDET
    // -------------------------------------------------

    const kaydedilenDosya =
      klasor.createFile(excelBlob);


    console.log(
      "Excel Drive'a kaydedildi: "
      + kaydedilenDosya.getName()
    );


    // Geçici Google Sheet'i çöpe at.
    DriveApp
      .getFileById(gecici.getId())
      .setTrashed(true);


    return true;

  }

  catch (error) {

    console.log(
      "Excel Drive'a kaydedilemedi: "
      + error
    );

    return false;
  }
}