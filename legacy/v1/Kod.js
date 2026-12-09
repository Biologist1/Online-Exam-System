// ======================================================
// BİLİŞİM TEKNOLOJİLERİ ONLINE SINAV SİSTEMİ
// Dr. Gülsüm MEÇO
// ======================================================


// ======================================================
// 1. TEMEL AYARLAR
// ======================================================

// Google Sheet ID
const SHEET_ID =
  "REPLACE_WITH_TEST_SPREADSHEET_ID";


// Google Sheet içinde otomatik oluşturulacak sayfalar
const EVENT_SHEET = "SinavOlaylari";
const RESULT_SHEET = "Sonuclar";
const ATTEMPT_SHEET = "Katilimcilar";


// Sınav durumunun tutulacağı anahtar
const EXAM_STATUS_KEY = "EXAM_STATUS";


// Öğretmen paneli şifresi.
// İstersen bunu değiştirebilirsin.
const DASHBOARD_KEY = "REPLACE_WITH_TEST_KEY";



// ======================================================
// 2. SINAV SORULARI
// ======================================================
//
// answer değerleri:
//
// 0 = A
// 1 = B
// 2 = C
// 3 = D
// 4 = E
//
// ======================================================

const QUESTIONS = [
  {
    "q": "Sentetik test 1: 1 + 100 kaçtır?",
    "options": [
      "102",
      "103",
      "104",
      "101",
      "106"
    ],
    "answer": 3
  },
  {
    "q": "Sentetik test 2: 2 + 100 kaçtır?",
    "options": [
      "103",
      "102",
      "105",
      "106",
      "107"
    ],
    "answer": 1
  },
  {
    "q": "Sentetik test 3: 3 + 100 kaçtır?",
    "options": [
      "104",
      "105",
      "106",
      "107",
      "103"
    ],
    "answer": 4
  },
  {
    "q": "Sentetik test 4: 4 + 100 kaçtır?",
    "options": [
      "105",
      "106",
      "104",
      "108",
      "109"
    ],
    "answer": 2
  },
  {
    "q": "Sentetik test 5: 5 + 100 kaçtır?",
    "options": [
      "105",
      "107",
      "108",
      "109",
      "110"
    ],
    "answer": 0
  },
  {
    "q": "Sentetik test 6: 6 + 100 kaçtır?",
    "options": [
      "107",
      "108",
      "109",
      "106",
      "111"
    ],
    "answer": 3
  },
  {
    "q": "Sentetik test 7: 7 + 100 kaçtır?",
    "options": [
      "108",
      "107",
      "110",
      "111",
      "112"
    ],
    "answer": 1
  },
  {
    "q": "Sentetik test 8: 8 + 100 kaçtır?",
    "options": [
      "109",
      "110",
      "111",
      "112",
      "108"
    ],
    "answer": 4
  },
  {
    "q": "Sentetik test 9: 9 + 100 kaçtır?",
    "options": [
      "110",
      "111",
      "109",
      "113",
      "114"
    ],
    "answer": 2
  },
  {
    "q": "Sentetik test 10: 10 + 100 kaçtır?",
    "options": [
      "110",
      "112",
      "113",
      "114",
      "115"
    ],
    "answer": 0
  },
  {
    "q": "Sentetik test 11: 11 + 100 kaçtır?",
    "options": [
      "112",
      "113",
      "114",
      "111",
      "116"
    ],
    "answer": 3
  },
  {
    "q": "Sentetik test 12: 12 + 100 kaçtır?",
    "options": [
      "113",
      "112",
      "115",
      "116",
      "117"
    ],
    "answer": 1
  },
  {
    "q": "Sentetik test 13: 13 + 100 kaçtır?",
    "options": [
      "114",
      "115",
      "116",
      "117",
      "113"
    ],
    "answer": 4
  },
  {
    "q": "Sentetik test 14: 14 + 100 kaçtır?",
    "options": [
      "115",
      "116",
      "114",
      "118",
      "119"
    ],
    "answer": 2
  },
  {
    "q": "Sentetik test 15: 15 + 100 kaçtır?",
    "options": [
      "115",
      "117",
      "118",
      "119",
      "120"
    ],
    "answer": 0
  },
  {
    "q": "Sentetik test 16: 16 + 100 kaçtır?",
    "options": [
      "117",
      "118",
      "119",
      "116",
      "121"
    ],
    "answer": 3
  },
  {
    "q": "Sentetik test 17: 17 + 100 kaçtır?",
    "options": [
      "118",
      "117",
      "120",
      "121",
      "122"
    ],
    "answer": 1
  },
  {
    "q": "Sentetik test 18: 18 + 100 kaçtır?",
    "options": [
      "119",
      "120",
      "121",
      "122",
      "118"
    ],
    "answer": 4
  },
  {
    "q": "Sentetik test 19: 19 + 100 kaçtır?",
    "options": [
      "120",
      "121",
      "119",
      "123",
      "124"
    ],
    "answer": 2
  },
  {
    "q": "Sentetik test 20: 20 + 100 kaçtır?",
    "options": [
      "120",
      "122",
      "123",
      "124",
      "125"
    ],
    "answer": 0
  }
];



// ======================================================
// 3. WEB SAYFALARINI AÇ
// ======================================================

function doGet(e) {

  const mode =
    e.parameter.mode || "";


  // ==========================================
  // ÖĞRETMEN PANELİ
  // ==========================================

  if (mode === "dashboard") {

    const key =
      e.parameter.key || "";


    if (key !== DASHBOARD_KEY) {

      return HtmlService
        .createHtmlOutput(
          `
          <div style="
            font-family:Arial;
            text-align:center;
            margin-top:100px;
          ">
            <h2>Yetkisiz erişim</h2>
          </div>
          `
        );

    }


    return HtmlService
      .createTemplateFromFile(
        "Dashboard"
      )
      .evaluate()
      .setTitle(
        "Canlı Sınav Takip Paneli"
      );

  }


  // ==========================================
  // ÖĞRENCİ SAYFASI
  // ==========================================

  return HtmlService
    .createTemplateFromFile(
      "Student"
    )
    .evaluate()
    .setTitle(
      "Bilişim Teknolojileri Sınavı"
    );

}



// ======================================================
// 4. SINAV DURUMU
// ======================================================
//
// NOT_STARTED = Henüz başlamadı
// OPEN        = Açık
// CLOSED      = Bitti
//
// ======================================================

function getExamStatus() {

  const properties =
    PropertiesService
      .getScriptProperties();


  const status =
    properties.getProperty(
      EXAM_STATUS_KEY
    );


  if (!status) {

    properties.setProperty(
      EXAM_STATUS_KEY,
      "NOT_STARTED"
    );

    return "NOT_STARTED";

  }


  return status;

}



// ======================================================
// 5. SINAVI MANUEL BAŞLAT
// ======================================================

function sinaviBaslat() {

  PropertiesService
    .getScriptProperties()
    .setProperty(
      EXAM_STATUS_KEY,
      "OPEN"
    );


  return {

    success: true,

    status: "OPEN"

  };

}



// ======================================================
// 6. SINAVI MANUEL BİTİR
// ======================================================

function sinaviBitir() {

  PropertiesService
    .getScriptProperties()
    .setProperty(
      EXAM_STATUS_KEY,
      "CLOSED"
    );


  return {

    success: true,

    status: "CLOSED"

  };

}

excelRaporunuDriveaKaydet();

// ======================================================
// 7. GOOGLE SHEET - OLAYLAR
// ======================================================

function getEventSheet() {

  const ss =
    SpreadsheetApp.openById(
      SHEET_ID
    );


  let sheet =
    ss.getSheetByName(
      EVENT_SHEET
    );


  if (!sheet) {

    sheet =
      ss.insertSheet(
        EVENT_SHEET
      );


    sheet.appendRow([

      "Tarih / Saat",

      "Oturum ID",

      "Ad Soyad",

      "E-posta",

      "Olay",

      "Detay"

    ]);


    sheet.setFrozenRows(1);

  }


  return sheet;

}



// ======================================================
// 8. GOOGLE SHEET - SONUÇLAR
// ======================================================

function getResultSheet() {

  const ss =
    SpreadsheetApp.openById(
      SHEET_ID
    );


  let sheet =
    ss.getSheetByName(
      RESULT_SHEET
    );


  if (!sheet) {

    sheet =
      ss.insertSheet(
        RESULT_SHEET
      );


    sheet.appendRow([

      "Tarih / Saat",

      "Oturum ID",

      "Ad Soyad",

      "E-posta",

      "Doğru",

      "Yanlış",

      "Boş",

      "Puan"

    ]);


    sheet.setFrozenRows(1);

  }


  return sheet;

}



// ======================================================
// 9. GOOGLE SHEET - KATILIMCILAR
// ======================================================

function getAttemptSheet() {

  const ss =
    SpreadsheetApp.openById(
      SHEET_ID
    );


  let sheet =
    ss.getSheetByName(
      ATTEMPT_SHEET
    );


  if (!sheet) {

    sheet =
      ss.insertSheet(
        ATTEMPT_SHEET
      );


    sheet.appendRow([

      "E-posta",

      "Ad Soyad",

      "Durum",

      "Başlama Zamanı",

      "Bitirme Zamanı",

      "Oturum ID",

      "Doğru",

      "Yanlış",

      "Boş",

      "Puan"

    ]);


    sheet.setFrozenRows(1);

  }


  return sheet;

}



// ======================================================
// 10. TEMİZLEME
// ======================================================

function temizle(value) {

  if (
    value === undefined ||
    value === null
  ) {

    return "";

  }


  return String(value)
    .substring(0, 500);

}



// ======================================================
// 11. E-POSTA NORMALLEŞTİRME
// ======================================================

function normalizeEmail(email) {

  return String(
    email || ""
  )
    .trim()
    .toLowerCase();

}



// ======================================================
// 12. E-POSTA KONTROLÜ
// ======================================================

function validEmail(email) {

  const pattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


  return pattern.test(
    normalizeEmail(email)
  );

}



// ======================================================
// 13. OLAYI SHEET'E YAZ
//
// Bu fonksiyon kendi başına LOCK ALMAZ.
// Böylece başka kilitli fonksiyonlardan güvenle çağrılabilir.
// ======================================================

function appendEventUnsafe(data) {

  const sheet =
    getEventSheet();


  sheet.appendRow([

    new Date(),

    temizle(
      data.sessionId
    ),

    temizle(
      data.name
    ),

    normalizeEmail(
      data.email
    ),

    temizle(
      data.type
    ),

    temizle(
      data.detail
    )

  ]);

}



// ======================================================
// 14. ÖĞRENCİ TARAFINDAN GELEN OLAYI KAYDET
// ======================================================

function logEvent(data) {

  const lock =
    LockService
      .getScriptLock();


  try {

    lock.waitLock(
      10000
    );


    appendEventUnsafe(
      data
    );


    return {
      success: true
    };


  } finally {

    lock.releaseLock();

  }

}



// ======================================================
// 15. ÖĞRENCİYE SORULARI GÖNDER
//
// Doğru cevaplar kesinlikle gönderilmez.
// ======================================================

function getSafeQuestions() {

  return QUESTIONS.map(
    function(item, index) {

      return {

        id: index,

        q: item.q,

        options:
          item.options

      };

    }
  );

}



// ======================================================
// 16. ÖĞRENCİNİN SINAVA BAŞLAMA İSTEĞİ
// ======================================================

function startExamRequest(data) {

  const lock =
    LockService
      .getScriptLock();


  try {

    lock.waitLock(
      10000
    );


    // ------------------------------------------
    // SINAV DURUMU
    // ------------------------------------------

    const examStatus =
      getExamStatus();


    if (
      examStatus ===
      "NOT_STARTED"
    ) {

      return {

        ok: false,

        status:
          "NOT_STARTED",

        message:
          "Sınav henüz öğretim elemanı tarafından başlatılmadı."

      };

    }


    if (
      examStatus ===
      "CLOSED"
    ) {

      return {

        ok: false,

        status:
          "CLOSED",

        message:
          "Sınav sona ermiştir."

      };

    }



    // ------------------------------------------
    // ÖĞRENCİ BİLGİLERİ
    // ------------------------------------------

    const email =
      normalizeEmail(
        data.email
      );


    const name =
      String(
        data.name || ""
      ).trim();


    const sessionId =
      String(
        data.sessionId || ""
      ).trim();



    if (!name) {

      return {

        ok: false,

        message:
          "Ad soyad bilgisi zorunludur."

      };

    }


    if (!validEmail(email)) {

      return {

        ok: false,

        message:
          "Geçerli bir e-posta adresi giriniz."

      };

    }


    if (!sessionId) {

      return {

        ok: false,

        message:
          "Oturum bilgisi oluşturulamadı."

      };

    }



    // ------------------------------------------
    // DAHA ÖNCE GİRDİ Mİ?
    // ------------------------------------------

    const sheet =
      getAttemptSheet();


    const values =
      sheet
        .getDataRange()
        .getValues();


    for (
      let i = 1;
      i < values.length;
      i++
    ) {

      const oldEmail =
        normalizeEmail(
          values[i][0]
        );


      const status =
        String(
          values[i][2] || ""
        );


      const oldSession =
        String(
          values[i][5] || ""
        );


      if (
        oldEmail === email
      ) {


        // --------------------------------------
        // DAHA ÖNCE TAMAMLADI
        // --------------------------------------

        if (
          status ===
          "TAMAMLANDI"
        ) {

          return {

            ok: false,

            completed: true,

            message:
              "Bu e-posta adresi ile sınav daha önce tamamlanmıştır."

          };

        }



        // --------------------------------------
        // AYNI OTURUM
        // Örn. sayfa yenilenmiş olabilir
        // --------------------------------------

        if (
          status ===
            "BASLADI" &&
          oldSession ===
            sessionId
        ) {

          return {

            ok: true,

            resumed: true,

            questions:
              getSafeQuestions()

          };

        }



        // --------------------------------------
        // BAŞKA CİHAZ / SEKME / OTURUM
        // --------------------------------------

        return {

          ok: false,

          message:
            "Bu e-posta adresi ile aktif bir sınav oturumu bulunmaktadır."

        };

      }

    }



    // ------------------------------------------
    // İLK KEZ GİRİYOR
    // ------------------------------------------

    sheet.appendRow([

      email,

      name,

      "BASLADI",

      new Date(),

      "",

      sessionId,

      "",

      "",

      "",

      ""

    ]);



    // Olay kaydı
    appendEventUnsafe({

      sessionId:
        sessionId,

      name:
        name,

      email:
        email,

      type:
        "SINAVA_BASLADI",

      detail:
        "Öğrenci sınavı başlattı."

    });



    return {

      ok: true,

      resumed: false,

      questions:
        getSafeQuestions()

    };


  } finally {

    lock.releaseLock();

  }

}



// ======================================================
// 17. SINAVI DEĞERLENDİR VE KAYDET
// ======================================================

function submitExam(data) {

  const lock =
    LockService
      .getScriptLock();


  try {

    lock.waitLock(
      10000
    );


    const email =
      normalizeEmail(
        data.email
      );


    const name =
      String(
        data.name || ""
      ).trim();


    const sessionId =
      String(
        data.sessionId || ""
      ).trim();


    const answers =
      data.answers || [];



    // ------------------------------------------
    // GEÇERLİ OTURUMU BUL
    // ------------------------------------------

    const attemptSheet =
      getAttemptSheet();


    const values =
      attemptSheet
        .getDataRange()
        .getValues();


    let attemptRow =
      -1;


    for (
      let i = 1;
      i < values.length;
      i++
    ) {

      const rowEmail =
        normalizeEmail(
          values[i][0]
        );


      const rowSession =
        String(
          values[i][5] || ""
        );


      if (
        rowEmail === email &&
        rowSession === sessionId
      ) {

        attemptRow =
          i + 1;

        break;

      }

    }



    if (
      attemptRow === -1
    ) {

      return {

        ok: false,

        message:
          "Geçerli sınav oturumu bulunamadı."

      };

    }



    // ------------------------------------------
    // DAHA ÖNCE GÖNDERİLDİ Mİ?
    // ------------------------------------------

    const currentStatus =
      String(
        attemptSheet
          .getRange(
            attemptRow,
            3
          )
          .getValue()
      );


    if (
      currentStatus ===
      "TAMAMLANDI"
    ) {

      return {

        ok: false,

        message:
          "Bu sınav daha önce gönderilmiştir."

      };

    }



    // ------------------------------------------
    // PUANLAMA
    // ------------------------------------------

    let correct = 0;
    let wrong = 0;
    let blank = 0;


    QUESTIONS.forEach(
      function(question, index) {

        const selected =
          answers[index];


        if (
          selected === null ||
          selected === undefined ||
          selected === ""
        ) {

          blank++;

        }

        else if (
          Number(selected)
          ===
          question.answer
        ) {

          correct++;

        }

        else {

          wrong++;

        }

      }
    );


    const score =
      correct * 5;



    // ------------------------------------------
    // SONUÇLAR SAYFASINA YAZ
    // ------------------------------------------

    const resultSheet =
      getResultSheet();


    resultSheet.appendRow([

      new Date(),

      sessionId,

      name,

      email,

      correct,

      wrong,

      blank,

      score

    ]);



    // ------------------------------------------
    // KATILIMCIYI TAMAMLANDI YAP
    // ------------------------------------------

    attemptSheet
      .getRange(
        attemptRow,
        3
      )
      .setValue(
        "TAMAMLANDI"
      );


    attemptSheet
      .getRange(
        attemptRow,
        5
      )
      .setValue(
        new Date()
      );


    attemptSheet
      .getRange(
        attemptRow,
        7,
        1,
        4
      )
      .setValues([[
        correct,
        wrong,
        blank,
        score
      ]]);



    // ------------------------------------------
    // OLAY KAYDI
    // ------------------------------------------

    appendEventUnsafe({

      sessionId:
        sessionId,

      name:
        name,

      email:
        email,

      type:
        "SINAVI_BITIRDI",

      detail:
        "Puan: "
        +
        score
        +
        " / 100"
       

    });

     sonucMailiGonder(email, name, correct, wrong, blank, score);



    // ------------------------------------------
    // ÖĞRENCİYE SONUCU GÖNDER
    // ------------------------------------------

    return {

      ok: true,

      correct:
        correct,

      wrong:
        wrong,

      blank:
        blank,

      score:
        score

    };


  } finally {

    lock.releaseLock();

  }

}



// ======================================================
// 18. ÖĞRETMEN PANELİ İÇİN OLAYLARI GETİR
// ======================================================

function getEvents(afterRow) {

  const sheet =
    getEventSheet();


  const lastRow =
    sheet.getLastRow();


  let start =
    Number(
      afterRow
    ) + 1;


  if (
    !start ||
    start < 2
  ) {

    start = 2;

  }


  // Yeni kayıt yok
  if (
    start > lastRow
  ) {

    return {

      lastRow:
        lastRow,

      events: []

    };

  }



  // Panel ilk açıldığında çok fazla kayıt varsa
  // yalnızca son 100 kaydı göster.
  if (
    Number(afterRow) <= 1 &&
    lastRow > 101
  ) {

    start =
      lastRow - 99;

  }



  const count =
    lastRow -
    start +
    1;


  const values =
    sheet
      .getRange(
        start,
        1,
        count,
        6
      )
      .getDisplayValues();



  const events =
    values.map(
      function(row, index) {

        return {

          row:
            start + index,

          time:
            row[0],

          sessionId:
            row[1],

          name:
            row[2],

          email:
            row[3],

          type:
            row[4],

          detail:
            row[5]

        };

      }
    );



  return {

    lastRow:
      lastRow,

    events:
      events

  };

}



// ======================================================
// 19. ÖĞRETMEN PANELİ İÇİN GENEL ÖZET
// ======================================================

function getExamSummary() {

  const attemptSheet =
    getAttemptSheet();


  const values =
    attemptSheet
      .getDataRange()
      .getValues();


  let started = 0;
  let completed = 0;


  for (
    let i = 1;
    i < values.length;
    i++
  ) {

    const status =
      String(
        values[i][2] || ""
      );


    if (
      status === "BASLADI"
    ) {

      started++;

    }


    if (
      status ===
      "TAMAMLANDI"
    ) {

      completed++;

    }

  }


  return {

    examStatus:
      getExamStatus(),

    active:
      started,

    completed:
      completed,

    total:
      started +
      completed

  };

}



// ======================================================
// 20. İLK KURULUM
//
// BUNU BİR KEZ MANUEL ÇALIŞTIRABİLİRSİN.
// GEREKLİ GOOGLE SHEET SAYFALARINI OLUŞTURUR.
// ======================================================

function ilkKurulum() {

  getEventSheet();

  getResultSheet();

  getAttemptSheet();


  const properties =
    PropertiesService
      .getScriptProperties();


  if (
    !properties.getProperty(
      EXAM_STATUS_KEY
    )
  ) {

    properties.setProperty(
      EXAM_STATUS_KEY,
      "NOT_STARTED"
    );

  }


  Logger.log(
    "İlk kurulum tamamlandı."
  );

  Logger.log(
    "Sınav durumu: "
    +
    getExamStatus()
  );

}

function mailTesti() {
  sonucMailiGonder(
    "BURAYA_KENDI_MAIL_ADRESINI_YAZ",
    "Test Öğrencisi",
    16,
    3,
    1,
    80
  );
}