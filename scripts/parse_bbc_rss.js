#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const xml2js = require('xml2js');

// Read the BBC RSS file
const xmlPath = path.join(__dirname, '..', 'data', 'bbc_rss.xml');
fs.readFile(xmlPath, 'utf8', (err, data) => {
  if (err) {
    console.error('Failed to read BBC RSS:', err);
    process.exit(1);
  }
  const parser = new xml2js.Parser({ explicitArray: false, mergeAttrs: true });
  parser.parseString(data, (err, result) => {
    if (err) {
      console.error('Failed to parse BBC RSS:', err);
      process.exit(1);
    }
    const items = result.rss.channel.item;
    const headlines = items.map(item => ({
      title: item.title?.$text || '',
      link: item.link?.$text || '',
      guid: item.guid?.$text || '',
      pubDate: item.pubDate?.$text || '',
    }));
    const outPath = path.join(__dirname, '..', 'data', 'bbc_headlines.json');
    fs.writeFile(outPath, JSON.stringify(headlines, null, 2), err => {
      if (err) {
        console.error('Failed to write bbc_headlines.json:', err);
        process.exit(1);
      }
      console.log(`Wrote ${headlines.length} headlines to ${outPath}`);
    });
  });
});