WiFiScan web page - hosting instructions
=========================================

The scanner talks to your phone over Bluetooth. Browsers only allow web pages
to use Bluetooth when the page comes from an HTTPS web address, so these files
must be put on any HTTPS host. Nothing in them is secret: your profiles and AP
names live on the scanner, not in the page.

Files
  index.html          the page
  sw.js               lets the page keep an offline copy on your phone (optional)
  guide.html          the user guide (opened from Setup -> User guide)
  WiFiScanner-pocket-guide-1sheet-PRINT.pdf   printable pocket guide (on GitHub only)
  README.txt          this file
  WiFiScanC5_BLE.ino  firmware source (Arduino-ESP32 core 3.3+, board "ESP32C5 Dev Module",
                      Flash 16MB, partition "16M Flash (3MB APP/9.9MB FATFS)")
  make_webfiles.py    rebuilds webfiles.h (the stored copies of all these files).
                      To rebuild the firmware: put the .ino and make_webfiles.py in a folder
                      named WiFiScanC5_BLE, the three web files in a "web" subfolder, run
                      python3 make_webfiles.py, then compile in Arduino IDE.

Option A - GitHub Pages (free)
  1. Sign in at github.com and create a new PUBLIC repository, e.g. "wifiscan".
  2. On the empty repo page click "uploading an existing file".
     Drag in index.html, sw.js, guide.html (and the PDF), then "Commit changes".
  3. Settings -> Pages -> Source "Deploy from a branch", Branch "main", folder
     "/ (root)" -> Save.
  4. After 1-2 minutes the page is at  https://<your-username>.github.io/wifiscan/
  To update later: Add file -> Upload files, drop in the new versions, commit.

Option B - Netlify Drop (free, no account needed to try)
  Go to app.netlify.com/drop and drag the folder containing these files onto it.
  You get an https://....netlify.app address. Create an account to keep it.

Option C - Cloudflare Pages, or any web host / NAS that serves HTTPS
  Upload the files into the same folder. Plain http:// will NOT work for Bluetooth.

Using it on iPhone
  iOS browsers (Safari, Chrome) do not support Web Bluetooth. Install the free
  "Bluefy - Web BLE Browser" app and open the page address in it.
  Shortcut / QR code: the link  bluefy://<address without https://>  opens the
  page directly in Bluefy, e.g.  bluefy://yourname.github.io/wifiscan/
  Make a QR code of that link and stick it on the scanner.

On a Mac or PC
  Chrome or Edge support Web Bluetooth directly. To try the page without
  hosting it:  python3 -m http.server 8000  in the folder with the files, then
  open http://localhost:8000 in Chrome (localhost counts as secure).

Getting these files from the scanner again
  Hold the BOOT button for 3 seconds while the scanner is running (or use
  Setup -> "Files mode" on the page). The LED turns purple and the scanner
  makes an open Wi-Fi network "WiFiScan-Files". Join it, browse to
  http://192.168.4.1 and download the files. Press RST to return to scanning.
