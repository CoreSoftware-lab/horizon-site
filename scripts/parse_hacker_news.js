#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { parseString } = require('xml2js');

// Read Hacker News RSS file
const xmlPath = path.join(__dirname, '..', 'data', 'hacker_news_rss.xml');
fs.readFile(xmlPath, 'utf8', (err, data) => {
  if (err) {
    console.error('Failed to read Hacker News RSS:', err);
    process.exit(1);
  }
  const parser = new xml2js.Parser({ explicitArray: false, mergeAttrs: true });
  parser.parseString(data, (err, result) => {
    if (err) {
      console.error('Failed to parse Hacker News RSS:', err);
      process.exit(1);
    }
    const items = result.rss.channel.item;
    const entries = items.map(item => ({
      title: item.title?.$text || '',
      link: item.link?.$text || '',
      comments_url: item.comments?.$text || '',
      pubDate: item.pubDate?.$text || '',
    }));
    const outPath = path.join(__dirname, '..', 'data', 'hn_headlines.json');
    fs.writeFile(outPath, JSON.stringify(entries, null, 2), err => {
      if (err) {
        console.error('Failed to write HN headlines:', err);
        process.exit(1);
      }
      console.log(`Wrote ${items.length} Hacker News items to ${outPath}`);
    });
  });
});