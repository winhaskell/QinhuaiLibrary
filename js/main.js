document.addEventListener('DOMContentLoaded', function () {
  // 1. 关怀版 / 大字号切换
  var careBtn = document.getElementById('careToggle');
  if (careBtn) {
    careBtn.addEventListener('click', function () {
      document.body.classList.toggle('large-mode');
      var on = document.body.classList.contains('large-mode');
      careBtn.textContent = on ? '关怀版 / 大字号：开' : '关怀版 / 大字号：关';
    });
  }

  // 2. 移动端导航切换
  var menuBtn = document.getElementById('menuToggle');
  var navMenu = document.getElementById('navMenu');
  if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', function () { navMenu.classList.toggle('open'); });
    navMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { navMenu.classList.remove('open'); });
    });
  }

  // 3. 馆藏书目库与 OPAC 检索
  var catalog = [
    { title: '红楼梦（脂砚斋重评石头记）', author: '曹雪芹 著', cat: 'paper', loc: '三楼文学借阅区 A3架 · 索书号 I242.4/12', status: '在馆可借' },
    { title: '金陵掌故与老城南记忆', author: '南京地方志编纂组', cat: 'local', loc: '三楼秦淮地方文献库 · 索书号 K295.31/08', status: '在馆可借' },
    { title: '江南贡院科举史研究', author: '周道振 编著', cat: 'journal', loc: '中国知网学术期刊库 · 馆内免费全文下载', status: '在线可阅' },
    { title: '十里秦淮河志', author: '秦淮文化研究会', cat: 'ebook', loc: '超星电子图书库 · 扫码/读者证全天候阅读', status: '在线可阅' },
    { title: '民国风度', author: '徐百柯', cat: 'paper', loc: '三楼历史借阅区 C2架 · 索书号 H810.9/45', status: '在馆可借' },
    { title: '秦淮灯彩与非遗手作图典', author: '秦淮非遗保护中心', cat: 'paper', loc: '四楼少儿与绘本专区 D1架 · 索书号 J528/19', status: '已借出' }
  ];

  var curCat = 'all';
  var tabs = document.querySelectorAll('.opac-tab');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      curCat = tab.getAttribute('data-cat');
      runOpacSearch();
    });
  });

  function runOpacSearch() {
    var input = document.getElementById('opacInput');
    var output = document.getElementById('opacOutput');
    if (!input || !output) return;
    var kw = input.value.trim();
    var matched = catalog.filter(function (item) {
      var catMatch = (curCat === 'all' || item.cat === curCat);
      var kwMatch = (!kw || item.title.indexOf(kw) !== -1 || item.author.indexOf(kw) !== -1 || item.loc.indexOf(kw) !== -1);
      return catMatch && kwMatch;
    });
    output.style.display = 'block';
    if (matched.length === 0) {
      output.innerHTML = '<div style="color:#5E646E;">未找到完全匹配的馆藏，欢迎点击下方“新书速递 / 荐购”提交采购需求。</div>';
      return;
    }
    output.innerHTML = matched.map(function (b) {
      var cls = b.status === '已借出' ? 'tag-out' : 'tag-ok';
      return '<div class="book-item"><div><strong>' + b.title + '</strong> · <span style="color:#5E646E;">' + b.author + '</span><div style="font-size:12px;color:#5E646E;">' + b.loc + '</div></div><span class="' + cls + '">' + b.status + '</span></div>';
    }).join('');
  }

  var searchBtn = document.getElementById('opacSearchBtn');
  var opacInput = document.getElementById('opacInput');
  if (searchBtn) searchBtn.addEventListener('click', runOpacSearch);
  if (opacInput) opacInput.addEventListener('keypress', function (e) { if (e.key === 'Enter') runOpacSearch(); });

  document.querySelectorAll('.hot-link').forEach(function (el) {
    el.addEventListener('click', function () {
      opacInput.value = el.getAttribute('data-kw');
      runOpacSearch();
    });
  });

  // 4. 文化活动报名
  window.joinLibraryEvent = function (title) {
    var info = prompt('正在报名【' + title + '】，请输入您的姓名与联系电话（例如：李明 13800000000）：');
    if (info && info.trim()) {
      var code = 'QH-ACT-' + Math.floor(1000 + Math.random() * 9000);
      alert('报名成功！\n活动名称：' + title + '\n签到核销码：' + code + '\n请凭此编号提前15分钟到馆签到。');
    }
  };


  
 // 5. 入馆与自习座位预约凭证生成（支持日历选日期 + 精确时间戳 + 限额说明）
  
  var bDateInput = document.getElementById('bDate');
  if (bDateInput) {
    var today = new Date();
    var tY = today.getFullYear();
    var tM = String(today.getMonth() + 1).padStart(2, '0');
    var tD = String(today.getDate()).padStart(2, '0');
    var todayStr = tY + '-' + tM + '-' + tD;
    bDateInput.setAttribute('min', todayStr); // 禁止选择过去的日期
    bDateInput.value = todayStr;              // 默认自动选中今天
  }
  
  var seatForm = document.getElementById('seatBookingForm');
  if (seatForm) {
    seatForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var code = 'QH-' + Math.floor(100000 + Math.random() * 900000);

      var now = new Date();
      var yyyy = now.getFullYear();
      var mm = String(now.getMonth() + 1).padStart(2, '0');
      var dd = String(now.getDate()).padStart(2, '0');
      var hh = String(now.getHours()).padStart(2, '0');
      var min = String(now.getMinutes()).padStart(2, '0');
      var ss = String(now.getSeconds()).padStart(2, '0');
      var timestamp = yyyy + '-' + mm + '-' + dd + ' ' + hh + ':' + min + ':' + ss;

      var area = document.getElementById('bArea').value;
      var limitNote = '按提交时间戳先到先入场';

      if (area === '三楼阅览室') {
        limitNote = '三楼阅览室上限 30 人，按提交时间戳先到先入场';
      } 
      else 
        if (area === '四楼阅览室') {
        limitNote = '四楼阅览室上限 20 人，按提交时间戳先到先入场';
      } 
        else 
          if (area === '一楼24小时自助图书馆') {
        limitNote = '一楼24小时自助图书馆上限 8 人，按提交时间戳先到先入场';
      }


      var visitDate = document.getElementById('bDate').value;
      var visitSlot = document.getElementById('bSlot').value;

      
      var box = document.getElementById('ticketPanel');
      
      box.style.display = 'block';
      
      box.innerHTML =
        '<strong style="color:#065F46;">✅ 秦淮区图书馆 · 入馆预约凭证已生成（编号：' + code + '）</strong>' +
        '<div style="margin-top:8px;font-size:14px;line-height:1.7;">' +
          '<strong>提交时间戳：</strong><span style="color:#B83B0A;font-weight:700;">' + timestamp + '</span>（' + limitNote + '）<br>' +
          '读者姓名：' + document.getElementById('bName').value + ' | 证件/电话：' + document.getElementById('bPhone').value + '<br>' +


        '预约区域：' + area + ' | 到馆时间：<strong>' + visitDate + ' ' + visitSlot + '</strong>' +
     
        '<div style="margin-top:8px;font-size:12px;color:#047857;">💡 提示：请截图保存此凭证（含完整时间戳），到馆后经工作人员核验时间戳顺序入场（迟到超过30分钟名额自动顺延）。</div>';
    });
  }
});











// PRIVACY POLICY MODAL
document.addEventListener('DOMContentLoaded', function () {

    const modal = document.getElementById('privacyModal');
    const openBtn = document.getElementById('privacyLink');
    const closeBtn = document.getElementById('privacyClose');
    const confirmBtn = document.getElementById('privacyConfirm');

    if (!modal || !openBtn || !closeBtn || !confirmBtn) {
        return;
    }

    function openPrivacy() {
        modal.classList.add('show');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        closeBtn.focus();
    }

    function closePrivacy() {
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        openBtn.focus();
    }

    openBtn.addEventListener('click', function (e) {
        e.preventDefault();
        openPrivacy();
    });

    closeBtn.addEventListener('click', closePrivacy);
    confirmBtn.addEventListener('click', closePrivacy);

    modal.addEventListener('click', function (e) {
        if (e.target === modal) {
            closePrivacy();
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closePrivacy();
        }
    });

});
