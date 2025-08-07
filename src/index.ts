import path from "path";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import readlineSync from "readline-sync";
import fs from "fs";

// Charger les variables d'environnement
dotenv.config();

const html = `
  <p style="color: black;">Bonjour,</p>

  <p style="color: black;">
    Je me présente, <strong style="color: black;">MANDIMBINIAINA Wenceslas Angelo</strong>, 
    étudiant en 3ᵉ année d’informatique au <strong style="color: black;">CNTEMAD</strong>.
  </p>

  <p style="color: black;">
    Dans le cadre de ma formation, je recherche un <strong style="color: black;">stage pratique</strong> 
    afin de mettre mes compétences en développement à votre service.
  </p>

  <p style="color: black;">
    Je peux contribuer à la <strong style="color: black;">numérisation et l’optimisation de vos processus</strong>, 
    par exemple : automatisation de tâches, développement d’applications internes ou amélioration d’outils existants.
  </p>

  <p style="color: black;">
    Vous trouverez ci-joint mon <strong style="color: black;">CV</strong> et ma 
    <strong style="color: black;">lettre de motivation</strong> détaillant mon profil et mes compétences.
  </p>

  <p style="color: black;">
    Je reste à votre disposition pour échanger ou convenir d’un entretien à votre convenance.
  </p>

  <p style="color: black;">
    Cordialement,
  </p>

  <p style="color: black;">
    <strong style="color: black;">MANDIMBINIAINA Wenceslas Angelo</strong><br />
    📞 <span style="color: black;">+261 34 92 750 28</span><br />
    📧 <span style="color: black;">wenceslasangelo@gmail.com</span>
  </p>
`;

// Récupération des variables d'env
const { EMAIL, EMAIL_PASS, SENDER_NAME, MAIL_SUBJECT, CV_PATH, LM_PATH } =
  process.env;

// 🔒 Vérification des champs obligatoires
const requiredEnvVars = {
  EMAIL,
  EMAIL_PASS,
  SENDER_NAME,
  MAIL_SUBJECT,
  CV_PATH,
  LM_PATH,
};

for (const [key, value] of Object.entries(requiredEnvVars)) {
  if (!value) {
    console.error(`❌ La variable ${key} est manquante dans le fichier .env`);
    process.exit(1);
  }
}

// 📩 Saisie de l'adresse email destinataire
const to = readlineSync.question("💬 Entre l'adresse email du destinataire : ");

// Configuration du transporteur mail
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: EMAIL,
    pass: EMAIL_PASS,
  },
});

// Vérification des fichiers
if (!fs.existsSync(CV_PATH!)) {
  console.error(`❌ CV non trouvé à l'emplacement : ${CV_PATH}`);
  process.exit(1);
}
if (!fs.existsSync(LM_PATH!)) {
  console.error(
    `❌ Lettre de motivation non trouvée à l'emplacement : ${LM_PATH}`
  );
  process.exit(1);
}

// Construction de l'email
const mailOptions = {
  from: EMAIL,
  to,
  subject: MAIL_SUBJECT,
  html,
  attachments: [
    {
      filename: "cv.pdf",
      path: path.resolve(CV_PATH!),
    },
    {
      filename: "lm.pdf",
      path: path.resolve(LM_PATH!),
    },
  ],
};

// Envoi
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error("❌ Échec de l'envoi :", error);
  } else {
    console.log(`✅ Mail bien envoyé à ${to} ✔️`);
  }
});
