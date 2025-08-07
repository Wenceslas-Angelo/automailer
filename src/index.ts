import path from "path";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import readlineSync from "readline-sync";

dotenv.config();

const to = readlineSync.question("💬 Entre l'adresse email du destinataire : ");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "wenceslasangelo@gmail.com",
    pass: process.env.EMAIL_PASS,
  },
});

const subject = "Demande de stage en développement informatique";
const body = `
Bonjour,

Je me présente, MANDIMBINIAINA Wenceslas Angelo, étudiant en 3ᵉ année d’informatique au CNTEMAD.
Dans le cadre de ma formation, je recherche un stage pratique afin de mettre mes compétences en développement à votre service.

Je peux contribuer à la numérisation et l’optimisation de vos processus, par exemple : automatisation de tâches, développement d’applications internes ou amélioration d’outils existants.

Vous trouverez ci-joints mon CV et ma lettre de motivation détaillant mon profil et mes compétences.

Je reste à votre disposition pour échanger ou convenir d’un entretien à votre convenance.

Cordialement,

MANDIMBINIAINA Wenceslas Angelo
+261 34 92 750 28
wenceslasangelo@gmail.com
`;

const mailOptions = {
  from: "wenceslasangelo@gmail.com",
  to,
  subject,
  text: body,
  attachments: [
    {
      filename: "cv.pdf",
      path: path.join(__dirname, "/assets/cv.pdf"),
    },
    {
      filename: "lm.pdf",
      path: path.join(__dirname, "/assets/lm.pdf"),
    },
  ],
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error("❌ Échec de l'envoi :", error);
  } else {
    console.log(`✅ Mail bien envoyé à ${to} ✔️`);
  }
});
