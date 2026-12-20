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

### 4. Analytics (optional)

The placeholder Google Analytics and Tag Manager code was removed because its IDs were not real. To use Google Analytics, create a web data stream for the live URL, then add this before `</head>` with your own ID:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-YOUR_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-YOUR_ID', {
    page_location: location.origin + location.pathname,
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
</script>
```

Keep the `page_location` line: share links hold people's names and expenses after the `#`, and it keeps them out of the reported page address. Check whether you need a privacy notice or cookie consent before turning analytics on.

## When you change the page

- Keep the title under about 60 characters and the description under about 155.
- Keep in-page link targets (such as `#faq`) to 10 characters or fewer. Longer ones are read as share codes.
- Update `lastmod` in `sitemap.xml` after a significant change.
- Test speed and accessibility with [PageSpeed Insights](https://pagespeed.web.dev/), and the preview by sending the link to yourself.
