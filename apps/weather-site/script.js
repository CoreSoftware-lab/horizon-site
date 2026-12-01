// Load weather data
fetch('/data/weather_tracker.json')
  .then(r => r.json())
  .then(data => {
    const pre = document.getElementById('weather-data');
    pre.textContent = JSON.stringify(data.daily, null, 2);
  })
  .catch(err => {
    document.getElementById('weather-data').textContent = 'Failed to load weather data';
    console.error(err);
  });

// Load news headlines (simple placeholder)
fetch('data/hacker_news_rss.xml')
  .then(r => r.text())
  .then(xml => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xml, 'application/xml');
    const items = doc.querySelectorAll('item');
    const list = document.getElementById('news-list');
    items.forEach(item => {
      const title = item.querySelector('title').textContent;
      const link = item.querySelector('link').textContent;
      const li = document.createElement('li');
      li.innerHTML = `<a href="${link}" target="_blank">${title}</a>`;
      list.appendChild(li);
    });
  })
  .catch(err => {
    document.getElementById('news-list').innerHTML = 'Failed to load news';
    console.error(err);
  });