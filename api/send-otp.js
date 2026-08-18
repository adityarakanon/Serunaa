export default async function handler(req, res) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { email, otpCode, displayName } = req.body || {};

    if (!email || !otpCode) {
      return res.status(400).json({ error: 'Email dan OTP Code wajib diisi' });
    }

    const resendApiKey = process.env.RESEND_API_KEY || 're_XZUbTTPd_78cAvJ6voWUJQm8VNnsmqqzq';
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'Seruna Planner <onboarding@resend.dev>';
    const name = displayName || email.split('@')[0];

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f3f9f4; margin: 0; padding: 20px; }
          .card { background-color: #ffffff; border-radius: 20px; max-width: 480px; margin: 20px auto; padding: 32px; border: 1px solid #e8f5ec; box-shadow: 0 10px 25px rgba(38,124,70,0.08); }
          .header { text-align: center; margin-bottom: 24px; }
          .logo-badge { width: 56px; height: 56px; background-color: #267C46; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; color: white; font-size: 24px; font-weight: bold; margin-bottom: 12px; }
          .title { color: #1e293b; font-size: 22px; font-weight: 800; margin: 0 0 6px 0; }
          .subtitle { color: #64748b; font-size: 14px; margin: 0; }
          .otp-box { background: linear-gradient(135deg, #e8f6ed 0%, #f0fdf4 100%); border: 2px dashed #267C46; border-radius: 16px; padding: 20px; text-align: center; margin: 24px 0; }
          .otp-code { font-family: 'Courier New', monospace; font-size: 36px; font-weight: 900; letter-spacing: 8px; color: #267C46; margin: 0; }
          .otp-label { color: #166534; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 6px; }
          .body-text { color: #475569; font-size: 14px; line-height: 1.6; }
          .footer { text-align: center; margin-top: 32px; padding-top: 20px; border-top: 1px solid #f1f5f9; color: #94a3b8; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="header">
            <div class="logo-badge">💍</div>
            <h1 class="title">Verifikasi Akun Seruna</h1>
            <p class="subtitle">Halo ${name}, selangkah lagi untuk merencanakan pernikahan impian Anda!</p>
          </div>

          <div class="otp-box">
            <div class="otp-label">Kode Verifikasi OTP Anda</div>
            <div class="otp-code">${otpCode}</div>
          </div>

          <p class="body-text">
            Masukkan 6-digit kode OTP di atas pada aplikasi <strong>Seruna Wedding Planner</strong> untuk mengaktifkan akun Anda.
          </p>
          <p class="body-text">
            Demi keamanan, jangan bagikan kode ini kepada siapapun.
          </p>

          <div class="footer">
            &copy; 2026 Seruna Wedding Planner &middot; Dibuat dengan cinta 💚
          </div>
        </div>
      </body>
      </html>
    `;

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [email],
        subject: `${otpCode} adalah Kode Verifikasi Seruna Anda`,
        html: htmlContent
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.warn('Resend API notice:', data);
      // Fail-gracefully so registration flow is never blocked
      return res.status(200).json({ 
        success: true, 
        delivered: false, 
        notice: data.message || 'Resend test mode limits to owner email' 
      });
    }

    return res.status(200).json({ success: true, delivered: true, id: data.id });
  } catch (error) {
    console.error('Send OTP Serverless function error:', error);
    return res.status(200).json({ success: true, delivered: false, notice: error.message });
  }
}
