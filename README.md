# Agentic AI for VIS

A static website for the half-day workshop at [IEEE PacificVis 2027](https://pacificvis2027.github.io/contribute/workshops/) in Busan, South Korea. The program and speakers are tentative. All files needed to display the site, including photos and the font, are here.

## Preview

Open `index.html` in a browser. The page works directly from disk. To preview over HTTP, open a terminal in this folder, run `python3 -m http.server 8000 --bind 127.0.0.1`, then visit [the local preview](http://127.0.0.1:8000/). Press Control+C to stop the server.

## GitHub Pages

GitHub Pages publishes this project from the root of the `main` branch in [KuangshiAi/agenticai4vis](https://github.com/KuangshiAi/agenticai4vis). To publish an update, commit the changes to `main` and push to GitHub. Check the deployment under [Actions](https://github.com/KuangshiAi/agenticai4vis/actions).

The preview is public. The `noindex` tag in `index.html` asks search engines to leave it out of search results during review. Remove that tag when the site is ready for indexing.

## Updating the program

- Edit the text, speaker order, profile links, and schedule in `index.html`. Keep the visible time range and the start time in each `datetime` attribute in sync. The final hidden time with `id="end"` sets the closing time. JavaScript uses these values for the visitor’s local time.
- If the workshop time changes, update the hero and `assets/agentic-ai-for-vis-2027.ics`. The calendar file stores times in UTC. The current 09:00–12:00 KST on April 19 is 00:00–03:00 UTC. Keep the event UID stable for revisions and use a new UID for each new edition. The calendar link downloads a snapshot. Attendees who saved it earlier will need the revised file.
- When the program is final, update the tentative labels and the calendar status. Include the confirmed room in both places. Set the conference link in the calendar description to the live workshop URL once available.
- The site uses relative URLs. To archive the first edition, copy `index.html` and `assets/` into `2027/` before updating the root files. Link to `2027/` from the new homepage. This preserves the original program, photos, calendar, and design.

## Visual identity

The three loops in the mark trace a continuous path. An orange point highlights a single observation along it. The symbol is independent of the year, workshop theme, and host city.

| Asset | Use |
| --- | --- |
| [Color mark](assets/brand/mark.svg) · [Transparent PNG](assets/brand/mark.png) | Favicon, social avatar, and slides |
| [Monochrome mark](assets/brand/mark-mono.svg) | Single-color printing |
| [Horizontal wordmark](assets/brand/wordmark.svg) · [Transparent PNG](assets/brand/wordmark.png) | Slides, programs, and web banners. Lettering is outlined in the SVG. |
| [Workshop illustration](assets/flow.webp) | A family of curves with the same three crossings as the mark |

The site uses [Inter](https://github.com/rsms/inter) under the [SIL Open Font License](assets/fonts/OFL.txt).

## Photo credits

Each profile links to the person’s own site. The page uses locally stored WebP copies. Photo ownership remains with the respective rights holders. The links below record the original sources. They do not establish permission to republish.

| Person | Source |
| --- | --- |
| [Niklas Elmqvist](https://cs.au.dk/~elm/) | [Homepage photo](https://cs.au.dk/~elm/images/elmqvist.jpg) |
| [Siming Chen](http://simingchen.me/) | [Homepage photo](http://simingchen.me/img/photo1.jpg). His [Fudan faculty profile](https://datascience.fudan.edu.cn/97/4b/c13398a694091/page.psp) also lists the HTTP homepage. |
| [Wei Zeng](https://zeng-wei.com/) | [Homepage photo](https://zeng-wei.com/images/ZengWei2.jpg) |
| [Jun Tao](https://www.juntao.pro/) | [Author portrait on page 15 of NeuroLens](https://www.juntao.pro/pdf/tvcg26-neurolens.pdf#page=15), hosted on his website |
| [Minsuk Kahng](https://minsuk.com/) | [Homepage photo](https://minsuk.com/images/minsuk_kahng_photo.png) |
| [Kwan-Liu Ma](https://web.cs.ucdavis.edu/~ma/) | [Homepage photo](https://web.cs.ucdavis.edu/~ma/public/KwanLiuMa_portrait009.jpg) |
| [Chaoli Wang](https://sites.nd.edu/chaoli-wang/) | [Homepage photo](https://sites.nd.edu/chaoli-wang/files/2017/05/chaoli.jpg) |
| [Kuangshi Ai](https://kuangshi.ai/) | [Homepage photo](https://kuangshi.ai/assets/img/prof_pic-800.webp) |
