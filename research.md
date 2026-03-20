---
layout: page
title: Research
subtitle: My research spans four interconnected themes — from developing new measurement technologies to modelling water resources under climate change.
permalink: /research/
---

<div class="theme-grid">
{% for theme in site.research %}
<div class="theme-card">
  <h3 class="theme-card__title">
    <a href="{{ theme.url | relative_url }}">{{ theme.title }}</a>
  </h3>
  <p class="theme-card__desc">{{ theme.summary }}</p>
</div>
{% endfor %}
</div>
