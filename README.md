# סל חכם - ניהול מחירי מכולת

אפליקציית PWA סטטית (ללא שרת) לחישוב אומדן קנייה לפי עסק, עם סריקת חשבוניות דרך Gemini.

## קבצים
- `index.html` - האפליקציה
- `styles.css` - עיצוב סטטי (נבנה מ-Tailwind, כ-18KB)
- `sw.js` - Service Worker לעבודה אופליין
- `manifest.json` - הגדרות התקנה למסך הבית
- `icon.svg` - אייקון האפליקציה
- `input.css`, `tailwind.config.js`, `package.json` - קבצי הבנייה של העיצוב (לשימוש רק אם משנים עיצוב)

## שינוי עיצוב
אם מוסיפים מחלקות Tailwind חדשות ב-`index.html`:
```
npm install
npm run build:css
```
ואז מעלים את `styles.css` המעודכן, ומעלים את גרסת המטמון ב-`sw.js`.

## העלאה ל-GitHub Pages
1. ב-github.com לוחצים על **New repository**, נותנים שם (למשל `smart-grocery`), ובוחרים **Public**.
2. לוחצים **uploading an existing file** ומעלים את כל הקבצים מהתיקייה, כולל `styles.css`. לוחצים **Commit changes**.
3. נכנסים ל-**Settings → Pages**. ב-**Source** בוחרים **Deploy from a branch**, ענף **main**, תיקייה **/ (root)**, ושומרים.
4. אחרי כדקה הכתובת תופיע בראש העמוד בצורה `https://<שם-משתמש>.github.io/smart-grocery/`.
5. פותחים את הכתובת בטלפון. באנדרואיד: תפריט הדפדפן ← **הוסף למסך הבית**. ב-iPhone: כפתור השיתוף ← **הוסף למסך הבית**.

## הערה
הנתונים נשמרים בדפדפן של הטלפון בלבד. לפני החלפת טלפון או ניקוי דפדפן, יש לייצא גיבוי JSON מלשונית **מאגר וגיבוי**.
