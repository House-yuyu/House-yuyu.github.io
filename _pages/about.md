---
layout: profile
permalink: /
title: ""
excerpt: ""
author_profile: true
wechat: ZhangXu_0809
visitor_map_stats: "https://mapmyvisitors.com/web/1ca6s"
visitor_map_image: "https://mapmyvisitors.com/map.png?cl=ffffff&w=600&t=tt&d=PWl3aqw8EzbPCOD-Rb2GCqWXTs9JrIMONvU6pSyRi28"
redirect_from:
  - /about/
  - /about.html
---

<div class="intro">
  {% include profile-photo.html %}
  <div class="bio">
    <div class="name-line">
      <h1>{{ site.title }} <span lang="zh-CN">{{ site.author.name_zh }}</span></h1>
      <button type="button" class="copy-name" data-copy="{{ site.author.name_zh }}" aria-label="Copy Chinese name" title="Copy Chinese name">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H3v13h2"/></svg>
      </button>
      <div class="cat-perch"></div>
    </div>
    <div class="lang-en">
      <p>I am a Ph.D. candidate at <a href="https://www.whu.edu.cn/">Wuhan University</a>, advised by Prof. <a href="https://jszy.whu.edu.cn/zhanglefei/zh_CN/index.htm">Lefei Zhang</a>. I am a member of the <a href="https://sigma.whu.edu.cn/">SIGMA Lab</a>, led by Prof. <a href="https://scholar.google.com.hk/citations?user=Shy1gnMAAAAJ&amp;hl=zh-CN">Bo Du</a>.</p>
      <p>My research focuses on <strong>low-level vision</strong>, especially all-in-one and agentic image restoration, as well as image and video quality assessment.</p>
      <p>I also study vision-language-action models, 3D reconstruction and spatial understanding, and work on diffusion models for text-to-image generation.</p>
      <p>I welcome research collaborations. Feel free to <a href="mailto:{{ site.author.email }}">email me</a> or reach me on WeChat at <button class="text-copy" data-copy="{{ page.wechat }}">{{ page.wechat }}</button>.</p>
    </div>
    <div class="lang-zh">
      <p>我是<a href="https://www.whu.edu.cn/">武汉大学</a>博士研究生，师从<a href="https://jszy.whu.edu.cn/zhanglefei/zh_CN/index.htm">张乐飞</a>教授，现为<a href="https://scholar.google.com.hk/citations?user=Shy1gnMAAAAJ&amp;hl=zh-CN">杜博</a>教授带领的 <a href="https://sigma.whu.edu.cn/">SIGMA 团队</a>成员。</p>
      <p>我的研究聚焦于<strong>低层视觉</strong>，主要方向包括一体化图像复原、智能体图像复原，以及图像与视频质量评价。</p>
      <p>我也关注视觉语言动作模型、三维重建与空间理解，并探索如何利用扩散模型根据文本描述生成图像。</p>
      <p>欢迎交流与合作。可以通过<a href="mailto:{{ site.author.email }}">邮件</a>或微信（<button class="text-copy" data-copy="{{ page.wechat }}">{{ page.wechat }}</button>）与我联系。</p>
    </div>
  </div>
</div>

<section id="news">
  <div class="section-heading">
    <h2><span class="lang-en">News</span><span class="lang-zh">新闻动态</span></h2>
    {% if site.data.news.size > 5 %}
    <button type="button" class="text-link" id="news-toggle" aria-expanded="false" aria-controls="news-list" hidden>
      <span class="closed"><span class="lang-en">All news</span><span class="lang-zh">全部动态</span></span>
      <span class="expanded"><span class="lang-en">Show less</span><span class="lang-zh">收起</span></span>
    </button>
    {% endif %}
  </div>
  <div id="news-list">{% include news.html %}</div>
</section>

<section id="publications">
  <div class="section-heading">
    <h2><span class="lang-en">Publications</span><span class="lang-zh">代表性论文</span></h2>
    <a class="scholar-link" href="{{ site.author.googlescholar }}"><i class="fas fa-graduation-cap"></i> Google Scholar ↗</a>
  </div>
  {% include publications.html %}
</section>

<section id="honors">
  <h2><span class="lang-en">Honors &amp; Awards</span><span class="lang-zh">荣誉奖励</span></h2>
  {% include honors.html %}
</section>

<section id="experience">
  <h2><span class="lang-en">Experience</span><span class="lang-zh">科研经历</span></h2>
  <div class="record institution">
    <img src="{{ '/images/organizations/horizon.png' | relative_url }}" alt="" width="56" height="56" loading="lazy">
    <div class="lang-en"><h3>Horizon Robotics</h3><p>Research intern with Dr. <a href="https://scholar.google.com.hk/citations?user=z-25fk0AAAAJ&amp;hl=zh-CN">Guoli Wang</a> and Dr. <a href="https://scholar.google.com.hk/citations?user=pCY-bikAAAAJ&amp;hl=zh-CN">Qian Zhang</a>.</p></div>
    <div class="lang-zh"><h3>地平线机器人</h3><p>研究实习生，与<a href="https://scholar.google.com.hk/citations?user=z-25fk0AAAAJ&amp;hl=zh-CN">王国利</a>博士和<a href="https://scholar.google.com.hk/citations?user=pCY-bikAAAAJ&amp;hl=zh-CN">张倩</a>博士开展合作。</p></div>
    <time>2023.10 – 2025.07</time>
  </div>
  <p class="lang-en">I also collaborate with Prof. <a href="https://scholar.google.com.hk/citations?user=D_S41X4AAAAJ&amp;hl=zh-CN">Weisi Lin</a> at Nanyang Technological University and Prof. <a href="https://scholar.google.com/citations?user=tZp-uVoAAAAJ&amp;hl=en">Yun Zhang</a> at Sun Yat-sen University.</p>
  <p class="lang-zh">我也与南洋理工大学<a href="https://scholar.google.com.hk/citations?user=D_S41X4AAAAJ&amp;hl=zh-CN">林维思</a>教授和中山大学<a href="https://scholar.google.com/citations?user=tZp-uVoAAAAJ&amp;hl=en">张云</a>教授保持合作。</p>
</section>

<section id="education">
  <h2><span class="lang-en">Education</span><span class="lang-zh">教育经历</span></h2>
  <div class="record institution">
    <img src="{{ '/images/organizations/whu.png' | relative_url }}" alt="" width="56" height="56" loading="lazy">
    <div class="lang-en"><h3><a href="https://www.whu.edu.cn/">Wuhan University</a></h3><p>Ph.D. candidate, advised by Prof. <a href="https://jszy.whu.edu.cn/zhanglefei/zh_CN/index.htm">Lefei Zhang</a>.</p></div>
    <div class="lang-zh"><h3><a href="https://www.whu.edu.cn/">武汉大学</a></h3><p>博士研究生，师从<a href="https://jszy.whu.edu.cn/zhanglefei/zh_CN/index.htm">张乐飞</a>教授。</p></div>
    <span class="period"><span class="lang-en">Present</span><span class="lang-zh">在读</span></span>
  </div>
  <div class="record institution">
    <img src="{{ '/images/organizations/gdut.png' | relative_url }}" alt="" width="56" height="56" loading="lazy">
    <div class="lang-en"><h3><a href="https://www.gdut.edu.cn/">Guangdong University of Technology</a></h3><p>M.Eng., advised by Dr. <a href="https://scholar.google.com.hk/citations?user=bJjd_kMAAAAJ&amp;hl=zh-CN">Huan Zhang</a> and Prof. <a href="https://scholar.google.com.hk/citations?user=hxDRrEQAAAAJ&amp;hl=zh-CN">Nian Cai</a>.</p></div>
    <div class="lang-zh"><h3><a href="https://www.gdut.edu.cn/">广东工业大学</a></h3><p>硕士研究生，师从<a href="https://scholar.google.com.hk/citations?user=bJjd_kMAAAAJ&amp;hl=zh-CN">张欢</a>博士和<a href="https://scholar.google.com.hk/citations?user=hxDRrEQAAAAJ&amp;hl=zh-CN">蔡念</a>教授。</p></div>
    <span class="period"><time>2021</time> – <time>2024</time></span>
  </div>
  <div class="record institution">
    <img src="{{ '/images/organizations/jhun.png' | relative_url }}" alt="" width="56" height="56" loading="lazy">
    <div class="lang-en"><h3><a href="https://www.jhun.edu.cn/">Jianghan University</a></h3><p>Bachelor’s degree</p></div>
    <div class="lang-zh"><h3><a href="https://www.jhun.edu.cn/">江汉大学</a></h3><p>本科</p></div>
    <span class="period"><time>2016</time> – <time>2020</time></span>
  </div>
</section>

<section id="services">
  <h2><span class="lang-en">Academic Service</span><span class="lang-zh">学术服务</span></h2>
  <div class="record">
    <div><h3><span class="lang-en">Conference Reviewer</span><span class="lang-zh">会议审稿人</span></h3>
    <p>ACM MM 2025~2027, ICLR 2024~2027, AAAI 2026~2027, CVPR 2026~2027, ICML 2026~2027, ECCV 2026.</p></div>
  </div>
  <div class="record">
    <div><h3><span class="lang-en">Journal Reviewer</span><span class="lang-zh">期刊审稿人</span></h3>
    <p>IEEE TPAMI, TIP, TNNLS, TCSVT, TMM, TGRS, IJCV, PR, NN, EAAI, ESWA<span class="lang-en">, among others.</span><span class="lang-zh"> 等。</span></p></div>
  </div>
</section>

{% if page.visitor_map_stats and page.visitor_map_image %}
<details class="map" open>
  <summary><span class="lang-en">Visitor Map</span><span class="lang-zh">访客地图</span></summary>
  <div id="visitor-map">
    <a href="{{ page.visitor_map_stats | escape }}" rel="noopener noreferrer" target="_blank">
      <img src="{{ page.visitor_map_image | escape }}" width="600" height="315" alt="Visitor map · MapMyVisitors" loading="eager">
    </a>
    <div class="map-status" role="status" hidden>
      <span class="map-loading"><span class="lang-en">Loading visitor map…</span><span class="lang-zh">正在加载访客地图…</span></span>
      <span class="map-error" hidden>
        <span class="lang-en">The map from MapMyVisitors could not be loaded.</span><span class="lang-zh">暂时无法加载 MapMyVisitors 访客地图。</span>
        <button type="button" class="text-link"><span class="lang-en">Retry</span><span class="lang-zh">重试</span></button>
      </span>
    </div>
    <div class="map-caption">
      <a href="{{ page.visitor_map_stats | escape }}" rel="noopener noreferrer" target="_blank"><span class="lang-en">View visitor statistics</span><span class="lang-zh">查看访问统计</span> ↗</a>
    </div>
  </div>
</details>
{% endif %}
