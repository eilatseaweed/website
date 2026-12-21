# הקמת המאגר ופרסום ב-GitHub Pages (פעם אחת)

1. ב-GitHub: **New repository** ← שם: `lab-website` ← **Public** (נדרש ל-GitHub Pages בחשבון חינמי) ← **Create**.
2. מעלים את כל תוכן התיקייה `lab-website` (כולל הקבצים `.pages.yml` והתיקיות `_posts`, `_data` וכו'):
   **Add file** ← **Upload files** ← גוררים את התוכן ← **Commit changes**.
   (חלופה: אני יכול לעשות את זה בשבילך אחרי שתאשר.)
3. **Settings** ← **Pages** ← תחת Build and deployment: Source = **Deploy from a branch**, Branch = `main`, תיקייה `/ (root)` ← **Save**.
4. אחרי 1–3 דקות האתר זמין בכתובת `https://<שם-המשתמש>.github.io/website/`.
   שימו לב: עד שמחברים את הדומיין, האתר נמצא בתת-תיקייה. כדי שהקישורים יעבדו שם, יש להגדיר ב-`_config.yml`:
   `baseurl: "/website"` – ולהחזיר ל-`""` כשמחברים את הדומיין.
5. חיבור הדומיין: ראו [DOMAIN.he.md](DOMAIN.he.md).
