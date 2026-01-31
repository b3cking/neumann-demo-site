/* ============================================
   Neumann János Általános Iskola
   Main JavaScript - No Framework, ES6+
   ============================================ */

(function () {
  'use strict';

  /* --- DOM Ready --- */
  function ready(fn) {
    if (document.readyState !== 'loading') {
      fn();
    } else {
      document.addEventListener('DOMContentLoaded', fn);
    }
  }

  ready(function () {
    initStickyHeader();
    initMobileMenu();
    initBackToTop();
    initAccordions();
    initNewsSearch();
    initDocSearch();
    initArchiveFilter();
    initLoadMore();
  });

  /* --- Sticky Header Shadow --- */
  function initStickyHeader() {
    var header = document.querySelector('.site-header');
    if (!header) return;

    var scrollThreshold = 10;

    function onScroll() {
      if (window.scrollY > scrollThreshold) {
        header.classList.add('site-header--scrolled');
      } else {
        header.classList.remove('site-header--scrolled');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* --- Mobile Menu --- */
  function initMobileMenu() {
    var toggle = document.querySelector('.menu-toggle');
    var mobileNav = document.querySelector('.mobile-nav');
    if (!toggle || !mobileNav) return;

    toggle.addEventListener('click', function () {
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      mobileNav.classList.toggle('mobile-nav--open');
      document.body.style.overflow = isOpen ? '' : 'hidden';
    });

    // Close on link click
    var links = mobileNav.querySelectorAll('.mobile-nav__link');
    links.forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('mobile-nav--open');
        document.body.style.overflow = '';
      });
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('mobile-nav--open')) {
        toggle.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('mobile-nav--open');
        document.body.style.overflow = '';
        toggle.focus();
      }
    });
  }

  /* --- Back to Top --- */
  function initBackToTop() {
    var btn = document.querySelector('.back-to-top');
    if (!btn) return;

    function onScroll() {
      if (window.scrollY > 400) {
        btn.classList.add('back-to-top--visible');
      } else {
        btn.classList.remove('back-to-top--visible');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* --- Accordions (Documents page) --- */
  function initAccordions() {
    var triggers = document.querySelectorAll('.accordion__trigger');
    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var item = trigger.closest('.accordion__item');
        var isOpen = item.classList.contains('accordion__item--open');

        // Close all others in same accordion
        var accordion = item.closest('.accordion');
        if (accordion) {
          accordion.querySelectorAll('.accordion__item--open').forEach(function (openItem) {
            openItem.classList.remove('accordion__item--open');
            openItem.querySelector('.accordion__trigger').setAttribute('aria-expanded', 'false');
          });
        }

        if (!isOpen) {
          item.classList.add('accordion__item--open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });

      // Keyboard support
      trigger.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          trigger.click();
        }
      });
    });
  }

  /* --- News Search (on /hirek/index.html) --- */
  function initNewsSearch() {
    var searchInput = document.getElementById('news-search');
    var clearBtn = document.getElementById('news-search-clear');
    var container = document.getElementById('news-list-container');
    if (!searchInput || !container) return;

    var items = container.querySelectorAll('.news-item');
    var noResults = document.getElementById('news-no-results');

    function filterNews() {
      var query = searchInput.value.toLowerCase().trim();
      var visibleCount = 0;

      items.forEach(function (item) {
        var title = (item.getAttribute('data-title') || '').toLowerCase();
        var excerpt = (item.getAttribute('data-excerpt') || '').toLowerCase();
        var body = (item.textContent || '').toLowerCase();

        if (!query || title.indexOf(query) !== -1 || excerpt.indexOf(query) !== -1 || body.indexOf(query) !== -1) {
          item.style.display = '';
          visibleCount++;
        } else {
          item.style.display = 'none';
        }
      });

      if (noResults) {
        noResults.style.display = visibleCount === 0 ? 'block' : 'none';
      }

      if (clearBtn) {
        clearBtn.classList.toggle('search-box__clear--visible', query.length > 0);
      }
    }

    searchInput.addEventListener('input', filterNews);

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        searchInput.value = '';
        filterNews();
        searchInput.focus();
      });
    }
  }

  /* --- Document Search (on /dokumentumok/index.html) --- */
  function initDocSearch() {
    var searchInput = document.getElementById('doc-search');
    var clearBtn = document.getElementById('doc-search-clear');
    if (!searchInput) return;

    var docItems = document.querySelectorAll('.doc-list__item');
    var accordionItems = document.querySelectorAll('.accordion__item');
    var noResults = document.getElementById('doc-no-results');

    function filterDocs() {
      var query = searchInput.value.toLowerCase().trim();
      var totalVisible = 0;

      accordionItems.forEach(function (accItem) {
        var docs = accItem.querySelectorAll('.doc-list__item');
        var visibleInCategory = 0;

        docs.forEach(function (doc) {
          var text = (doc.textContent || '').toLowerCase();
          if (!query || text.indexOf(query) !== -1) {
            doc.style.display = '';
            visibleInCategory++;
          } else {
            doc.style.display = 'none';
          }
        });

        if (query && visibleInCategory > 0) {
          accItem.classList.add('accordion__item--open');
          accItem.querySelector('.accordion__trigger').setAttribute('aria-expanded', 'true');
        }

        if (query && visibleInCategory === 0) {
          accItem.style.display = 'none';
        } else {
          accItem.style.display = '';
        }

        totalVisible += visibleInCategory;
      });

      if (noResults) {
        noResults.style.display = (query && totalVisible === 0) ? 'block' : 'none';
      }

      if (clearBtn) {
        clearBtn.classList.toggle('search-box__clear--visible', query.length > 0);
      }
    }

    searchInput.addEventListener('input', filterDocs);

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        searchInput.value = '';
        filterDocs();
        searchInput.focus();
      });
    }
  }

  /* --- Archive Year Filter --- */
  function initArchiveFilter() {
    var filterBtns = document.querySelectorAll('.filter-btn[data-year]');
    var container = document.getElementById('archive-list-container');
    if (!filterBtns.length || !container) return;

    var items = container.querySelectorAll('.news-item');
    var noResults = document.getElementById('archive-no-results');

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        // Update active
        filterBtns.forEach(function (b) { b.classList.remove('filter-btn--active'); });
        btn.classList.add('filter-btn--active');

        var year = btn.getAttribute('data-year');
        var visibleCount = 0;

        items.forEach(function (item) {
          var itemYear = item.getAttribute('data-year');
          if (year === 'all' || itemYear === year) {
            item.style.display = '';
            visibleCount++;
          } else {
            item.style.display = 'none';
          }
        });

        if (noResults) {
          noResults.style.display = visibleCount === 0 ? 'block' : 'none';
        }
      });
    });

    // Also handle search in archive
    var searchInput = document.getElementById('archive-search');
    var clearBtn = document.getElementById('archive-search-clear');
    if (!searchInput) return;

    function filterArchiveSearch() {
      var query = searchInput.value.toLowerCase().trim();
      var activeYear = document.querySelector('.filter-btn--active');
      var year = activeYear ? activeYear.getAttribute('data-year') : 'all';
      var visibleCount = 0;

      items.forEach(function (item) {
        var itemYear = item.getAttribute('data-year');
        var text = (item.textContent || '').toLowerCase();
        var matchYear = (year === 'all' || itemYear === year);
        var matchSearch = (!query || text.indexOf(query) !== -1);

        if (matchYear && matchSearch) {
          item.style.display = '';
          visibleCount++;
        } else {
          item.style.display = 'none';
        }
      });

      if (noResults) {
        noResults.style.display = visibleCount === 0 ? 'block' : 'none';
      }

      if (clearBtn) {
        clearBtn.classList.toggle('search-box__clear--visible', query.length > 0);
      }
    }

    searchInput.addEventListener('input', filterArchiveSearch);

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        searchInput.value = '';
        filterArchiveSearch();
        searchInput.focus();
      });
    }
  }

  /* --- Load More (Archive) --- */
  function initLoadMore() {
    var btn = document.getElementById('load-more-btn');
    if (!btn) return;

    var container = document.getElementById('archive-list-container');
    if (!container) return;

    var items = container.querySelectorAll('.news-item');
    var showCount = 10;
    var currentCount = showCount;

    // Hide items beyond initial count
    items.forEach(function (item, i) {
      if (i >= showCount) {
        item.classList.add('news-item--hidden');
        item.style.display = 'none';
      }
    });

    function updateButton() {
      var hiddenItems = container.querySelectorAll('.news-item--hidden');
      if (hiddenItems.length === 0) {
        btn.style.display = 'none';
      }
    }

    updateButton();

    btn.addEventListener('click', function () {
      var hiddenItems = container.querySelectorAll('.news-item--hidden');
      var toShow = Math.min(showCount, hiddenItems.length);

      for (var i = 0; i < toShow; i++) {
        hiddenItems[i].classList.remove('news-item--hidden');
        hiddenItems[i].style.display = '';
      }

      updateButton();
    });
  }

})();
