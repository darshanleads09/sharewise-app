# Sharewise SEO guide

Live site: https://darshanleads09.github.io/sharewise-app/

## Already in place

- Title, description and canonical URL in `index.html`
- Link preview tags and image (`images/og-image.png`, 1200 x 630)
- Structured data (`WebApplication`)
- One main heading, page landmarks, labelled fields and buttons
- "How to" and question sections that search engines can read
- `sitemap.xml` and the Google verification file (do not delete `google1b84e3765a3bbb6d.html`)
- `_config.yml` keeps internal notes and documents off the public site

## To do

### 1. Google Search Console

1. Open [Search Console](https://search.google.com/search-console) and add the URL prefix `https://darshanleads09.github.io/sharewise-app/`.
2. Verify it with the HTML file method. The file is already in the repository.
3. Under **Sitemaps**, submit `sitemap.xml`.
4. Use **URL inspection** on the home page and choose **Request indexing**.

Submitting the sitemap matters here. Search engines read `robots.txt` only from the root of a domain, so the one in this project is ignored at its current address.

### 2. Bing Webmaster Tools

Open [Bing Webmaster Tools](https://www.bing.com/webmasters) and import the site from Search Console.

### 3. GitHub repository

In the **About** box of the repository, add the live site as the website. It is a useful link to the app.

## Visitor counts

The app counts visits with [GoatCounter](https://darshanleads09.goatcounter.com). On the dashboard:

- `/sharewise-app/`: visits
- `share-tapped`: someone used a share button with expenses to send
- `shared-bill-opened`: someone loaded a bill from a shared link

Many opened bills per share means that sharing is bringing people in. The numbers are a guide: ad blockers hide some visitors. To leave out your own visits, add your IP address to the ignored addresses in the GoatCounter settings.

The code is the `count()` function in `index.html`. Only pass it fixed names. Share links hold people's names and expenses after the `#`, so never send the page address.

## When you change the page

- Keep the title under about 60 characters and the description under about 155.
- Keep in-page link targets (such as `#faq`) to 10 characters or fewer. Longer ones are read as share codes.
- Update `lastmod` in `sitemap.xml` after a significant change.
- Test speed and accessibility with [PageSpeed Insights](https://pagespeed.web.dev/), and the preview by sending the link to yourself.
