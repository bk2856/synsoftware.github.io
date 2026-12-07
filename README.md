# synsoftware.com website

This repository is the synsoftware.com website. GitHub Pages publishes it
straight from the `main` branch.

It is plain HTML, CSS and a little JavaScript. There is no site builder, no
database and no build step. To view it, just double-click `index.html`.

## What is in this repository

| File / folder | What it is |
|---|---|
| `index.html` | The synsoftware.com home page (all sections on one page). |
| `assets/css/site.css` | The look of the site. **Shared by every Synergy site.** |
| `assets/js/site.js` | Phone menu button, footer year, and sending the inquiry form. |
| `assets/img/` | Pictures and the small tab icon. |
| `template.html` | A fill-in-the-blanks copy for the service sites (cobava, HillProduce, ...). Hidden from search engines. |
| `privacy.html`, `sms-terms.html`, `optin.html` | Twilio pages: do not change (see below). |
| `CNAME` | Tells GitHub Pages to use the synsoftware.com address. |
| `contact/contact.php` | Optional form handler for the outside server (see below). |

## Checking the guessed text

Some text was written as a placeholder because the real facts were not
available (for example, aumscript.org could not be reached). Open the page with
`?review` at the end of the address, for example `index.html?review`, and every
guessed piece shows inside an orange dashed box. In the HTML these pieces have
`class="guess"`. When you have replaced the text, remove the word `guess`.

## Making a service site (cobava, PayVia, ...)

1. Copy the `assets` folder and `template.html` into the new site's folder,
   and rename `template.html` to `index.html`.
2. Open `index.html` in any text editor and replace every `[[ ... ]]`.
3. Change the four colour lines in the `<style>` block near the top.
4. Delete sections you do not need. Every section starts with a clear
   `<!-- ==== NAME ==== -->` comment.

Because every site uses the same `site.css`, a design fix made once can be
copied to all sites.

## The inquiry form

A static site cannot store messages by itself, so the form hands them to
something else. The `<form>` tag has two settings:

- `data-email` — Synergy's address for inquiries. It is currently info@synsoftware.com (an alias of the admin mailbox)
. To change it later, search index.html and contact/contact.php for that
  address and replace all 3 places.
- `data-endpoint` — where the message is sent. Choose one:

| Option | Set `data-endpoint` to | Good for |
|---|---|---|
| **A. Nothing yet** (current setting) | `""` (empty) | Works today. The visitor's email app opens with the message filled in. Some visitors have no email app, so this is a stop-gap. |
| **B. Free form service** (recommended now) | e.g. `https://formspree.io/f/XXXXXXX` or `https://api.web3forms.com/submit` | Works on GitHub Pages and any server. Messages arrive by email and are kept in the service's dashboard. Free tiers allow about 50 to 250 messages a month. |
| **C. Own server script** | `contact/contact.php` | After the move to the outside server, if it has PHP. Emails each message and saves it to a CSV file. No outside company involved. |

For option B with Web3Forms, also add
`<input type="hidden" name="access_key" value="YOUR-KEY">` inside the form.

## Pages that must stay exactly as they are (Twilio)

`privacy.html`, `sms-terms.html` and `optin.html` are registered with Twilio for the
cobava.com SMS campaign. When this new site replaces the old one, these three files
must stay **at the same addresses** (synsoftware.com/privacy.html and so on) and
**unchanged**. They sit at the top of the repository next to `index.html`, and the footer links to all three. Do not rename, move or edit
them until the campaign is moved to cobava.com.

## Moving to the outside server

Copy everything except `CNAME`, `README.md` and `.gitattributes` to the server's web folder, including the three
Twilio pages above. All links are relative, so nothing else needs changing.
