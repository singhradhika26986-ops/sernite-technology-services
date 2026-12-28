# Local preview for Sernite

Open the Sernite folder in VS Code and open its terminal.

Install the project dependencies if they are not already installed.

~~~powershell
npm --prefix client install
npm --prefix server install
~~~

Start the preview from the project root.

~~~powershell
npm run preview:local
~~~

Open the URL printed in the terminal. The default is http://localhost:5001. Keep the terminal open while presenting.

If that port is already in use, choose another local port.

~~~powershell
$env:PREVIEW_PORT = '5003'
npm run preview:local
~~~

Open http://localhost:5003 and http://localhost:5003/docs/hr-presentation.html for the screenshot gallery. Stop the preview with Ctrl+C.

The preview uses a temporary MongoDB instance and illustrative content. Its data may reset when stopped. The five account and administration pages are status screens. The Render service currently needs a persistent database connection before it can start online.

For offline review, open the extracted hr-presentation.html from sernite-hr-review.zip. Keep the screenshots and demo-recording folders alongside it.
