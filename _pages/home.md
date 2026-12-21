---
title: "PaSS Lab - Home"
layout: homelay
excerpt: "PaSS Lab - CS @ University of Houston"
sitemap: false
permalink: /
---

We are a dynamic research group at the department of [Computer Science](https://cs.uh.edu) and at the [University of Houston](http://uh.edu). 

We have two overarching goals: first, understanding, proving, and guaranteeing  
**Software Quality**, including bug finding, security vulnerability detection, and even patch generation. Second, to help improve the **Software Productivity** though novel approaches. We particularly focus on efficient and effective code translation and program synthesis. 


{% include photo-collage.html %}


{% assign projects = site.projects | sort: 'order' %}
{% if projects.size > 0 %}We are currently working on {% for project in projects %}{% if forloop.first %}{% elsif forloop.last %}{% if forloop.length > 2 %}, and {% else %} and {% endif %}{% else %}, {% endif %}<a href="{{ project.url | relative_url }}">{{ project.title | escape }}</a>{% endfor %}. {% endif %}We will exchange ideas with world class groups working in these areas.

<!-- **We are looking for passionate new PhD students, Postdocs, and Master students to join the team** [(more info)](https://www.allanlab.org/vacancies) **!** -->





<section class="collaborators" aria-labelledby="collaborators-heading" markdown="0">
  <h2 id="collaborators-heading">Collaborations</h2>
  <p>We are actively looking for new collaborators. Some of our collaborators include:</p>
  <div class="collaborators-grid">
    <a class="collaborator-card" href="https://ssrg.ece.vt.edu/">
      <img src="https://brand.vt.edu/content/brand_vt_edu/en/licensing/university-trademarks/jcr:content/content/vtmulticolumn/vt-items_1/adaptiveimage.transform/xl-medium/image.png" alt="">
      <span class="collaborator-name">Virginia Tech</span>
    </a>
    <a class="collaborator-card" href="https://e2.unl.edu/">
      <img src="https://wdn-cdn.unl.edu/wdn/templates_6.1/includes/global/favicon/icon.svg" alt="">
      <span class="collaborator-name">Nebraska–Lincoln</span>
    </a>
    <a class="collaborator-card" href="https://iqseclab.rahmanmsaidur.com/">
      <img src="https://www.utep.edu/_assets/images-template/utep-mb.svg" alt="">
      <span class="collaborator-name">UTEP</span>
    </a>
  </div>
</section>
