//server-rendered HTML template
export default ({ markup }) => {
  return `<!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="utf-8">
          <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Roboto:100,300,400">
          <link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons">
          <title>MERN Skeleton</title>
          <style>
              a{
                text-decoration: none
              }
          </style>
        </head>
        <body>
          <div id="root">${markup}</div>
         <script type="text/javascript" src="/dist/bundle.js"></script>
        </body>
      </html>`
}
