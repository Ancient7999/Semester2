/* Arabic UI + RTL layer (0.02).
   Materials whose catalog entry carries lang:"ar" (Arabic Language, Islamic Ethics,
   Communication Skills) render their cards, sets and quiz screens right-to-left with
   Arabic labels. English materials are untouched. Every label goes through at(), which
   returns the English original when no Arabic mode is active, so this file never changes
   the English site. */
(function(){
  const AR = {
    'Practice':'تدرب',
    'Practice sets':'مجموعات التدريب',
    'Practice · ':'تدريب · ',
    'Lecture set ':'محاضرة ',
    'Lecture sets ':'محاضرات ',
    'Lectures':'المحاضرات',
    'Sets':'المجموعات',
    'Set':'مجموعة',
    'Bank not loaded yet.':'لم يتم تحميل بنك الأسئلة بعد.',
    'questions':'أسئلة',
    'questions · ':'أسئلة · ',
    'question':'سؤال',
    'solved':'محلولًا',
    'set':'مجموعة',
    'sets':'مجموعات',
    'remaining this run':'متبقية في هذه الجولة',
    'left in this run':'متبقية في هذه الجولة',
    'Resumed · ':'تم الاستئناف · ',
    'left':'متبقية',
    'Nothing left in this set · reset solved to replay':'لم يتبقَّ شيء في هذه المجموعة · أعد ضبط المحلول لإعادة اللعب',
    'Loading question bank…':'جارٍ تحميل بنك الأسئلة…',
    'Failed to load bank.':'فشل تحميل بنك الأسئلة.',
    'Back to portal':'العودة إلى الصفحة الرئيسية',
    '📖 Study notes':'📖 ملاحظات الدراسة',
    '📖 Picture study':'📖 دراسة بالصور',
    '📖 Study':'📖 دراسة',
    'Question banks →':'بنوك الأسئلة ←',
    'Quiz coming soon · study notes →':'الاختبار قريباً · ملاحظات الدراسة ←',
    'Picture study →':'دراسة بالصور ←',
    'Coming Soon':'قريباً',
    'Coming soon':'قريباً',
    'Draft':'مسودة',
    'Unfinished · still being written':'غير مكتمل · ما زال قيد الكتابة',
    'Locked':'مقفل',
    'Unavailable':'غير متاح',
    'Semester 2 version, coming soon.':'نسخة الفصل الثاني، قريباً.',
    'Study notes':'ملاحظات الدراسة',
    'Study notes · ':'ملاحظات الدراسة · ',
    'Picture study · ':'دراسة بالصور · ',
    'Not the final version yet':'ليست النسخة النهائية بعد',
    'Not the final version yet. Some questions may still change.':'ليست النسخة النهائية بعد. بعض الأسئلة قد تتغير.',
    'This material is locked':'هذا المحتوى مقفل',
    'This question bank is not ready yet':'بنك الأسئلة هذا غير جاهز بعد',
    'Study notes are still loading':'ملاحظات الدراسة ما زالت قيد التحميل',
    'This material opens its study notes':'يفتح هذا المحتوى ملاحظات الدراسة',
    'materials':'المحتوى',
    '(locked)':'(مقفل)',
    'Study Interface':'واجهة الدراسة',
    'Study':'دراسة',
    'Open Quiz':'فتح الاختبار',
    'Semester 2':'الفصل الثاني',
    'Semester 2 · Quiz Interface':'الفصل الثاني · واجهة الاختبار',
    '← All subjects':'→ كل المواد',
    '← Practice sets':'→ مجموعات التدريب',
    '← Return to interface':'→ العودة إلى الواجهة',
    '← Back':'→ رجوع',
    '← Results':'→ النتائج',
    'Next →':'التالي ←',
    'Finish':'إنهاء',
    'Return to first unanswered':'العودة إلى أول سؤال غير مجاب',
    'Restart':'إعادة',
    'Reset this set?':'إعادة ضبط هذه المجموعة؟',
    'This clears solved progress for this card.':'سيؤدي هذا إلى مسح تقدم المحلول لهذه البطاقة.',
    'Leave this set?':'مغادرة هذه المجموعة؟',
    'This takes you back to the previous menu.':'سيعيدك هذا إلى القائمة السابقة.',
    'Leave':'مغادرة',
    'Stay':'البقاء',
    'Are you sure?':'هل أنت متأكد؟',
    'Confirm':'تأكيد',
    'Cancel':'إلغاء',
    'Reset':'إعادة ضبط',
    'Reset solved':'إعادة ضبط المحلول',
    'Run complete':'اكتملت الجولة',
    'Answer review':'مراجعة الإجابات',
    'practice run':'جولة تدريب',
    'results':'النتائج',
    'ready':'جاهز',
    'Fullscreen':'ملء الشاشة',
    ' · materials':' · المحتوى',
    /* question types on set cards */
    'linking':'ربط',
    'choice':'اختيار',
    'stepped':'متدرّج',
    'select-all':'اختيار متعدد',
    'select all':'اختيار متعدد',
    'short answer':'إجابة قصيرة',
    'labeling':'تسمية',
    'ordering':'ترتيب',
    /* set-card stats */
    'Not started':'لم يبدأ',
    'Time in this run so far':'الوقت حتى الآن في هذه الجولة',
    'Time of the last finished run':'وقت آخر جولة منتهية',
    'last score':'آخر نتيجة',
    /* navigator titles */
    'Linking question':'سؤال ربط',
    'Short answer':'إجابة قصيرة',
    'Select all that apply':'اختر كل ما ينطبق',
    ' — answered':' — تمت الإجابة',
    ' — skipped — unanswered':' — تم تخطيه — بدون إجابة',
    'Skipped — unanswered':'تم تخطيه — بدون إجابة',
    'Answered':'تمت الإجابة',
    'Stepped question · ':'سؤال متدرّج · ',
    ' steps':' خطوات',
    'Step answered':'تمت الإجابة على الخطوة',
    'Step ':'الخطوة ',
    'Locked — opens step ':'مقفلة — تفتح الخطوة ',
    ', the last unlocked step':': آخر خطوة مفتوحة',
    /* quiz chrome */
    'Quiz':'اختبار',
    /* step flow */
    ' · next step unlocked':' · فُتحت الخطوة التالية',
    'step ':'الخطوة ',
    ' of ':' من ',
    'Series recap':'ملخص السلسلة',
    /* multi select */
    'wrong':'خاطئة',
    'missed':'فائتة',
    ' · try again':' · حاول مجددًا',
    'select at least one option':'اختر خيارًا واحدًا على الأقل',
    /* short answer */
    'Type your answer':'اكتب إجابتك',
    'Accepted answers':'الإجابات المقبولة',
    'Insert a symbol':'إدراج رمز',
    'Insert ':'إدراج ',
    'Disable typing hints':'تعطيل تلميحات الكتابة',
    'Completed for you':'أُكمِلت نيابةً عنك',
    'not that one · try again':'ليست هذا · حاول مجددًا',
    'wrong capitalization · try again':'حالة الأحرف خاطئة · حاول مجددًا',
    'missing slash · try again':'الشرطة مفقودة · حاول مجددًا',
    'missing hyphen · try again':'الشرطة الواصلة مفقودة · حاول مجددًا',
    'missing slash and wrong capitalization · try again':'الشرطة مفقودة وحالة الأحرف خاطئة · حاول مجددًا',
    'blank ':'خانة ',
    'already entered · type another form':'أُدخِلت مسبقًا · اكتب صيغة أخرى',
    'right':'صحيحة',
    ' to go':' متبقية',
    'Box ':'خانة ',
    /* matching */
    'Hold on a term or a meaning, drag the thread, release on the other side.':'اضغط مطوّلًا على مصطلح أو معنى، ثم اسحب الخيط وأفلته على الجهة المقابلة.',
    'Terms':'المصطلحات',
    'Meanings':'المعاني',
    'Clear drawings':'مسح الرسوم',
    'Remove random incorrect or incomplete drawings; correct links stay locked':'يزيل الرسوم الخاطئة أو الناقصة عشوائيًا؛ تبقى الروابط الصحيحة مقفلة',
    /* review */
    'All links locked':'كل الروابط مقفلة',
    'Incomplete':'غير مكتمل',
    'Put in order':'رُتِّبت',
    'Not finished':'لم تكتمل',
    'Correct order:':'الترتيب الصحيح:',
    'Labels placed: ':'عناصر مضبوطة: ',
    'Your answer':'إجابتك',
    'Answer':'الإجابة',
    'Your picks':'اختياراتك',
    'Correct':'الصحيح',
    'Your pick':'اختيارك',
    /* results screen */
    ' · elapsed ':' · الزمن المنقضي '
  };

  /* English → Arabic label map; at() keeps English when Arabic mode is off. */
  window.At = function(text){
    if(!window.ArabicUi || !window.ArabicUi.active) return text;
    const s = String(text);
    return Object.prototype.hasOwnProperty.call(AR, s) ? AR[s] : s;
  };
  window.at = window.At; /* quiz-engine.js and index.html call the short name */
  /* Always translate, regardless of ArabicUi.active — used for Arabic material cards on the
     English portal, which stay Arabic/RTL per-card (request: the whole card in Arabic). */
  window.AtRaw = function(text){
    const s = String(text);
    return Object.prototype.hasOwnProperty.call(AR, s) ? AR[s] : s;
  };
  const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  const AR_OPT_KEYS = ['أ','ب','ج','د','هـ','و','ز','ح','ط','ي'];
  /* Convert Western digits 0-9 to Arabic-Indic ٠-٩ only while Arabic mode is active. */
  window.arNum = function(v){
    const s = String(v == null ? '' : v);
    if(!window.ArabicUi || !window.ArabicUi.active) return s;
    return s.replace(/\d/g, d => AR_DIGITS[d]);
  };

  window.ArabicUi = {
    active: false,
    optKey: function(i){
      if(!this.active) return String.fromCharCode(65 + i);
      return AR_OPT_KEYS[i] || window.arNum(i + 1);
    },
    /* True for a catalog material (or the whole subject) marked lang:"ar". */
    isArabic: function(m){
      if(!m) return false;
      if(m.lang === 'ar') return true;
      if(Array.isArray(m.lectures) && m.lectures.length) return false;
      return false;
    },
    apply: function(on){
      this.active = !!on;
      ['setsView','quizView','studyView','portalView'].forEach(id=>{
        const v = document.getElementById(id);
        if(!v) return;
        v.classList.toggle('rtl-ui', !!on);
        if(id === 'studyView' || id === 'setsView' || id === 'quizView'){
          if(on){ v.setAttribute('dir','rtl'); v.setAttribute('lang','ar'); }
          else { v.removeAttribute('dir'); v.removeAttribute('lang'); }
        }
      });
      document.body.classList.toggle('rtl-ui', !!on);
      if(window.__activeMaterial) window.__activeMaterial.__rtl = !!on;
      this.chrome(!!on);
    },
    /* Called by index.html when a material opens; portal cards use their own flag. */
    forMaterial: function(m){
      const on = !!(m && m.lang === 'ar');
      this.apply(on);
      return on;
    },
    /* static label swap: every entry is [element id, English default]; the English text is
       remembered on first run, so toggling back restores the page exactly */
    chrome: function(on){
      const LABELS = {
        statusText: 'ready', quizSub: 'practice run',
        setsBtn: '← Return to interface', againSetsBtn: '← Return to interface', reviewMenuBtn: '← Return to interface',
        portalBackBtn: '← All subjects', studyBackBtn: '← All subjects', studyQuizBtn: 'Open Quiz',
        backBtn: '← Back', nextBtn: 'Next →',
        finalHeading: 'Run complete', restartBtn: 'Restart',
        reviewHeading: 'Answer review', reviewBackBtn: '← Results',
        resetModalTitle: 'Reset this set?', resetModalText: 'This clears solved progress for this card.',
        resetModalCancel: 'Cancel', resetModalConfirm: 'Reset',
        studyTitle: 'Study Interface', materialsLabel: 'Materials',
        setsTitle: 'Practice', bankMeta: 'Loading bank…'
      };
      Object.keys(LABELS).forEach(id=>{
        const el = document.getElementById(id);
        if(!el) return;
        if(!el.dataset.arEn) el.dataset.arEn = el.textContent;
        el.textContent = on ? at(LABELS[id]) : el.dataset.arEn;
      });
      // fullscreen buttons: "Fullscreen · F" is text + <span class="fs-key">, only the text node changes
      document.querySelectorAll('.fs-btn').forEach(btn=>{
        const key = btn.querySelector('.fs-key');
        if(!key || !btn.firstChild || btn.firstChild.nodeType !== 3) return;
        if(btn.dataset.arEn == null) btn.dataset.arEn = btn.firstChild.nodeValue;
        btn.firstChild.nodeValue = on ? at('Fullscreen') : btn.dataset.arEn;
      });
      const resetSolved = document.getElementById('resetSolvedBtn');
      if(resetSolved){ if(!resetSolved.dataset.arEn) resetSolved.dataset.arEn = resetSolved.textContent; resetSolved.textContent = on ? at('Reset solved') : resetSolved.dataset.arEn; }
      const qHint = document.querySelector('#quizScreen .kbd-hint');
      if(qHint){
        if(!qHint.dataset.arEnHtml) qHint.dataset.arEnHtml = qHint.innerHTML;
        qHint.innerHTML = on
          ? '<span class="kbd">↑ ↓</span> / <span class="kbd">١–٤</span> اختيار · <span class="kbd">Enter</span> إجابة / التالي · <span class="kbd">←</span> التالي · <span class="kbd">→</span> السابق · <span class="kbd">F</span> ملء الشاشة · <span class="kbd">Esc</span> خروج'
          : qHint.dataset.arEnHtml;
      }
      const elClock = document.getElementById('elapsed');
      if(elClock && /^[0-9٠-٩]{2}:[0-9٠-٩]{2}$/.test(elClock.textContent.trim())){
        elClock.textContent = on ? window.arNum(elClock.textContent) : elClock.textContent.replace(/[٠-٩]/g, c => String(AR_DIGITS.indexOf(c)));
      }
    }
  };
})();
