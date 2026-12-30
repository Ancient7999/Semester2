var APP_INFO = {
  releases: [
    {
      version: '0.02',
      date: '30/12/2026',
      changes: [
        'دعم اللغة العربية والاتجاه من اليمين إلى اليسار في ملاحظات الدراسة وأسئلة الاختبار للمواد الثلاث: اللغة العربية، الأخلاق الإسلامية وآداب المهنة، ومهارات الاتصال.',
        'ترجمة واجهة الأسئلة بالكامل إلى العربية (البطاقات، الأشرطة، التلميحات، النتائج).',
        'إجابات الأسئلة القصيرة المتعددة تُكتب الآن في حقول مستقلة، والفاصلة العربية تعادل الفاصلة الإنجليزية في التصحيح، ويقبل الترتيب أي صيغة صحيحة.',
        'تصحيح أخطاء إملائية في محاضرات مهارات الاتصال ومراجعة وتصحيح الآيات القرآنية.',
        'Upgraded all 30 Picture Study figures across Biology and Chemistry to high-resolution freely licensed Wikimedia Commons diagrams and lab photographs, with darker accent-tinted surfaces, dark entry fields, and per-image credits underneath each picture.',
        'Embedded Biology\'s interactive diagrams inside Biology Study Notes, fixed mood emoji colors to override the color picker accent site-wide, and fixed the Formulas section so each subject shows only its own formulas.'
      ]
    },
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
