var APP_INFO = {
  releases: [
    {
      version: '0.01',
      date: '30/12/2026',
      changes: [
        'Initial release.'
      ]
    }
  ]
};
// the current version (the top block), in the shape the rest of the site uses
APP_INFO.version = APP_INFO.releases[0].version;
APP_INFO.revisionDate = APP_INFO.releases[0].date;
APP_INFO.changelog = APP_INFO.releases[0].changes;
