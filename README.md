# Downtown Donuts

- Name: Chance Spradley
- GitHub: TODO add link
- Term: Spring 2026

A website prototype for Downtown Donuts.  It has a home page, a menu, an about page, and a page where customers can read
and post comments. It uses Express, Pug, MariaDB, and plain CSS and JavaScript.

## Setup Instructions

These steps are for a GitHub Codespace.

1. Install MariaDB. You only need to do this once. When it asks, set the root
   password to `12345` and answer `n` to unix_socket authentication (and everything else).

   ```bash
   ./setup_scripts/install_db.sh
   ```

2. Create the comments table ( Use password `12345` from previous step ):

   ```bash
   sudo mysql -u root -p < ./setup_scripts/create_comments_table.sql
   ```

3. Install the packages:

   ```bash
   npm install
   ```

4. Start the site:

   ```bash
   npm start
   ```

5. Open forwarded port 3000 in your browser.

If comments won't load, check that the database is on with
`sudo service mariadb status`. Start it with `sudo service mariadb start`. The
database login is in `bin/db.js`. Also you can re run `./setup_scripts/install_db.sh` and try to change root's password back to `12345` if permission is denied.

## Design Decisions

The logo looks like half a donut rising over a line, so the home page turns it into a sunrise over downtown. The sun follows the current
time, and the text below it shows if the shop is open. 


 The page uses the brands colors for the backgrounds, lines and drawings. Italianno font is only used for the company name.

PDFs are hard to read on a phone so I made the menu in
`data/menu.js`, so prices only need to be changed in one place.
The PDF can still be viewed or downloaded from the menu page. If prices change,
replace the PDF in `public/files` too.

The donut on the about page has one sprinkle for each year since 1992. It shows the shop's history and updates itself.

The logo is the only image file. The donuts and the city are drawn on canvases with a few small functions for circles and lines.

## How a Comment Gets Posted

1. The browser stops the normal form submit, turns off the button, and sends the
   name and comment to `POST /api/comments` as JSON.
2. The server removes HTML tags, trims spaces, and checks the length.
3. If something is wrong, the server sends back a 400 with a message for each
   field, and the page shows it under that field.
4. If it's fine, the server saves it. The `?` placeholders keep typed text from
   running as SQL. The database sets the time.
5. The page loads the newest comments again from `GET /api/comments?page=1`. It
   adds them with `textContent`, so typed code shows up as plain text.

Comments show 10 per page, with Newer and Older buttons.

## Edge Cases

| What happens | How it is handled |
| --- | --- |
| The server or database is down | The page shows a friendly message and a Try again button for the list. Text in the form stays there. Error details only go to the server log. |
| Only spaces | The server trims the text and asks for a name and a comment. |
| 10,000 characters | The server rejects it and says the limit is 500. The name limit is 50. Anything over 100 KB gets the same message. |
| Fast double-clicks on Post | The button turns off after the first click, and extra clicks are ignored, so it posts once. |
| HTML or script tags | The server removes tags, and the page only shows comments as plain text. |
| A page number that doesn't exist | The server sends the closest real page. |

### Known problems

- Text typed like a tag, such as `<yum>`, gets removed.

## Challenges & Learnings

The first version used SVG drawings. The second
used only CSS, but it needed layered gradients and masks. The final version is canvas with plain circles and straight lines.

A missing page was meant to show a 404, but `app.js`
used `createError` without importing it. Importing `http-errors` fixed it. The
error page also showed the stack trace, so now it shows a friendly message and
only the server log gets the details.

The starter opened one connection when it started
and kept reusing it I googled it and it recommend to use a connection pool instead.

## Citations

- Google Fonts: Italianno and Montserrat
- https://stackoverflow.com/questions/64202060/mysql-connection-vs-connection-pool
