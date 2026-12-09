function sonucMailiGonder(email, name, correct, wrong, blank, score) {

  try {

    const subject = "Bilişim Teknolojileri Sınav Sonucunuz";

    const htmlBody = `
      <div style="font-family:Arial,sans-serif;">
        <h2>Bilişim Teknolojileri Sınav Sonucu</h2>

        <p>Sayın ${name},</p>

        <p>Sınavınız tamamlanmıştır.</p>

        <p><strong>Doğru:</strong> ${correct}</p>
        <p><strong>Yanlış:</strong> ${wrong}</p>
        <p><strong>Boş:</strong> ${blank}</p>

        <h2>${score} / 100</h2>

        <p>Bu e-posta otomatik olarak gönderilmiştir.</p>
      </div>
    `;

    MailApp.sendEmail({
      to: email,
      subject: subject,
      body: "Sınav sonucunuz: " + score + " / 100",
      htmlBody: htmlBody,
      name: "Bilişim Teknolojileri Sınavı"
    });

    return true;

  } catch (error) {

    console.log("Mail hatası: " + error);

    return false;
  }
}