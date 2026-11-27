
const express = require("express");
const app = express();

// Normal HTML response
app.get("/proof", (req, res) => {
    res.status(200).type("html").send(`
        <!DOCTYPE html>
        <html>
          <body>
            <h1>SSRF-TEST-12345</h1>
            <p>Custom response from my server</p>
          </body>
        </html>
    `);
});

// Redirect endpoint
app.get("/redirect", (req, res) => {
    res.redirect(302, "http://localhost.me");
});

app.listen(3000, () => {
    console.log("Server running");
});
