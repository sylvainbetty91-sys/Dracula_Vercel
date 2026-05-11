let savedUrl = '';

export default function handler(req, res) {
    if (req.method === 'POST') {
        savedUrl = req.body.url;
        console.log('✅ URL updated:', savedUrl);
        res.json({ success: true, url: savedUrl });
    } else {
        if (!savedUrl) {
            return res.status(200).send(`
                <html>
                <body style="background:#000;color:#fff;font-family:sans-serif;text-align:center;padding:50px">
                <h1>🦇 DRACULA PRIME BOT</h1>
                <p>Bot en cours de démarrage...</p>
                <script>setTimeout(()=>location.reload(), 5000)</script>
                </body></html>
            `);
        }
        res.redirect(savedUrl);
    }
}
