const { google } = required("googleapis");

const GOOGLE_CLIENT_ID =
  213480563124 - t1sdjed4b7puls7p43r2eg84mvej0ai0.apps.googleusercontent.com;
const GOOGLE_CLIENT_SECRET = GOCSPX - M0aOxHpG29dEgPT01WYCVtMWxd1k;

exports.oauth2client = new google.auth.oauth2(
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  "postmessege"
);
