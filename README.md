# Widestride website

Upload everything in this folder to the root of your GitHub repository, then turn on Settings > Pages (branch: main, folder: root).

| File | Page |
|---|---|
| index.html | Home |
| about.html, product.html, approach.html, contact.html, legal.html | Website pages |
| open-account.html | Account opening page, links to the form and the admin portal |
| register.html | Account opening form |
| admin.html | Admin portal |
| css/brand.css | Logo colours and font for every page, including the form and admin portal |
| css/site.css | Layout of the website pages |
| js/main.js | Menu, enquiry form and projection sliders |

## After the site is live

1. In Apps Script, change `FORM_URL` in `CONFIG` to the address of the new `register.html`.
2. Go to Deploy > Manage deployments > Edit > New version > Deploy. The Web App URL stays the same.
3. Create a test client in the admin portal and submit one application.

If the Web App URL ever changes, update `WEB_APP_URL` in both `register.html` and `admin.html`.
