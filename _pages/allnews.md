---
title: "News"
layout: textlay
excerpt: "Allan Lab at Leiden University."
sitemap: false
permalink: /allnews.html
---

<section class="news-archive" aria-labelledby="archive-heading" markdown="0">
  <header class="news-archive-header">
    <span class="news-archive-label">From the lab</span>
    <h1 id="archive-heading">News</h1>
  </header>
  <ol class="news-archive-list">
    {% for article in site.data.news %}
    <li class="news-archive-item">
      <span class="news-archive-date">{{ article.date }}</span>
      <div class="news-archive-headline">{{ article.headline | markdownify }}</div>
    </li>
    {% endfor %}
  </ol>
</section>
