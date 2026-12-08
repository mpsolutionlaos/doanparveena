/* =========================================================
   main.js — dùng chung cho cả 5 trang
   Mỗi chức năng đều kiểm tra phần tử có tồn tại hay không
   trước khi xử lý, vì không phải trang nào cũng có đủ phần tử.
   1. Menu thu gọn trên điện thoại
   2. Nút "Lên đầu trang"
   3. Bộ lọc sở thích (chỉ có ở so-thich.html)
   ========================================================= */
(function () {
  'use strict';

  // Người dùng có bật chế độ giảm chuyển động hay không
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Menu thu gọn ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.getElementById('site-nav');

  if (navToggle && siteNav) {
    // Mở hoặc đóng menu, đồng thời cập nhật thuộc tính cho trình đọc màn hình
    function setMenu(open) {
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
      siteNav.classList.toggle('is-open', open);
    }

    navToggle.addEventListener('click', function () {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setMenu(!isOpen);
    });

    // Nhấn Escape để đóng menu và đưa focus về nút menu
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        navToggle.focus();
      }
    });

    // Khi màn hình rộng ra (máy tính), tự đóng menu di động
    const desktopQuery = window.matchMedia('(min-width: 880px)');
    desktopQuery.addEventListener('change', function (event) {
      if (event.matches) setMenu(false);
    });
  }

  /* ---------- 2. Nút "Lên đầu trang" ---------- */
  const backToTop = document.querySelector('.back-to-top');

  if (backToTop) {
    // Chỉ hiện nút khi đã cuộn xuống quá 400px
    function updateBackToTop() {
      backToTop.classList.toggle('is-visible', window.scrollY > 400);
    }

    window.addEventListener('scroll', updateBackToTop, { passive: true });
    updateBackToTop();

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      // Đưa focus về đầu trang để người dùng bàn phím tiếp tục từ đầu
      const skipLink = document.querySelector('.skip-link');
      if (skipLink) skipLink.focus({ preventScroll: true });
    });
  }

  /* ---------- 3. Bộ lọc sở thích ---------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const hobbyItems = document.querySelectorAll('[data-category]');
  const filterStatus = document.getElementById('filter-status');

  if (filterButtons.length > 0 && hobbyItems.length > 0) {
    filterButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        const selected = button.dataset.filter; // "all", "cong-nghe", ...
        let visibleCount = 0;

        // Đánh dấu nút đang chọn
        filterButtons.forEach(function (btn) {
          btn.setAttribute('aria-pressed', String(btn === button));
        });

        // Hiện thẻ phù hợp, ẩn thẻ không phù hợp
        hobbyItems.forEach(function (item) {
          const match = selected === 'all' || item.dataset.category === selected;
          item.hidden = !match;
          if (match) visibleCount++;
        });

        // Thông báo kết quả (vùng aria-live sẽ được trình đọc màn hình đọc lên)
        if (filterStatus) {
          const groupName = selected === 'all' ? 'tất cả các nhóm' : 'nhóm ' + button.textContent.trim();
          filterStatus.textContent = 'Đang hiển thị ' + visibleCount + ' sở thích thuộc ' + groupName + '.';
        }
      });
    });
  }
})();
