/* AI机场志 (aijichang.pro) — 零框架轻量交互脚本（导航折叠、站内搜索、机场横向对比） */
(function () {
  "use strict";

  var rootPrefix = (document.body && document.body.getAttribute("data-root")) || "";

  function rel(path) {
    return rootPrefix + path;
  }

  /* 1. 移动端折叠导航 */
  var menuBtn = document.querySelector("[data-menu-toggle]");
  var drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      var open = drawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  if (drawer && menuBtn) {
    /* already wired */
  }

  /* 1.5 分类筛选标签 + 关键词实时过滤（首页矩阵 / 博客 100 篇 / 教程 30 篇渐进增强） */
  var filterBars = document.querySelectorAll("[data-filter-bar]");
  for (var f = 0; f < filterBars.length; f++) {
    (function (bar) {
      var targetSel = bar.getAttribute("data-filter-bar");
      var container = document.querySelector(targetSel);
      var countEl = document.querySelector("[data-filter-count]");
      var searchBox = document.querySelector("[data-hub-search]");
      if (!container) return;
      var items = container.querySelectorAll("[data-category]");
      var activeCat = "all";

      function applyFilters() {
        var q = searchBox ? (searchBox.value || "").trim().toLowerCase() : "";
        var visible = 0;
        for (var k = 0; k < items.length; k++) {
          var el = items[k];
          var cats = (el.getAttribute("data-category") || "").split(/\s+/);
          var catMatch = activeCat === "all" || cats.indexOf(activeCat) !== -1;
          var textMatch = !q || el.textContent.toLowerCase().indexOf(q) !== -1;
          var show = catMatch && textMatch;
          el.classList.toggle("is-hidden", !show);
          if (show) visible++;
        }
        if (countEl) countEl.textContent = "当前显示 " + visible + " 项";
      }

      bar.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-filter]");
        if (!btn) return;
        activeCat = btn.getAttribute("data-filter");
        var btns = bar.querySelectorAll("[data-filter]");
        for (var b = 0; b < btns.length; b++) btns[b].classList.remove("is-active");
        btn.classList.add("is-active");
        applyFilters();
      });

      if (searchBox) {
        searchBox.addEventListener("input", applyFilters);
      }
    })(filterBars[f]);
  }

  /* 2. 站内搜索弹窗 */
  var searchModal = document.getElementById("search-modal");
  var searchInput = document.getElementById("site-search-input");
  var searchResults = document.getElementById("site-search-results");
  var searchOpenBtns = document.querySelectorAll("[data-search-open]");
  var searchCloseBtns = document.querySelectorAll("[data-search-close]");

  function renderSearch(query) {
    if (!searchResults || !window.SITE_SEARCH_INDEX) return;
    var q = (query || "").trim().toLowerCase();
    var list = window.SITE_SEARCH_INDEX;
    var matches = !q
      ? list.slice(0, 8)
      : list.filter(function (item) {
          var hay = (item.title + " " + item.desc + " " + (item.tags || "")).toLowerCase();
          return hay.indexOf(q) !== -1;
        });

    if (matches.length === 0) {
      searchResults.innerHTML =
        '<div style="padding:1.25rem;text-align:center;color:#64748b;font-size:0.92rem;">未找到与“' +
        escapeHtml(query) +
        '”直接匹配的页面，建议尝试：微风网络、隐形人、飞猫云、飞V、性价比、IPLC、Clash。</div>';
      return;
    }

    var html = matches
      .slice(0, 12)
      .map(function (item) {
        return (
          '<a class="search-result-item" href="' +
          rel(item.path) +
          '"><strong>' +
          escapeHtml(item.title) +
          '</strong><span>' +
          escapeHtml(item.category + " · " + item.desc) +
          "</span></a>"
        );
      })
      .join("");
    searchResults.innerHTML = html;
  }

  function openSearch() {
    if (!searchModal) return;
    searchModal.classList.add("is-open");
    renderSearch(searchInput ? searchInput.value : "");
    if (searchInput) {
      setTimeout(function () {
        searchInput.focus();
      }, 20);
    }
  }

  function closeSearch() {
    if (!searchModal) return;
    searchModal.classList.remove("is-open");
  }

  for (var i = 0; i < searchOpenBtns.length; i++) {
    searchOpenBtns[i].addEventListener("click", openSearch);
  }
  for (var j = 0; j < searchCloseBtns.length; j++) {
    searchCloseBtns[j].addEventListener("click", closeSearch);
  }
  if (searchModal) {
    searchModal.addEventListener("click", function (e) {
      if (e.target === searchModal) closeSearch();
    });
  }
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      renderSearch(searchInput.value);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeSearch();
      closeContact();
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    }
  });

  /* 2.5 联络我们弹窗与一键复制 */
  var contactModal = document.getElementById("contact-modal");
  var contactOpenBtns = document.querySelectorAll("[data-contact-open]");
  var contactCloseBtns = document.querySelectorAll("[data-contact-close]");

  function openContact() {
    if (!contactModal) return;
    contactModal.classList.add("is-open");
  }
  function closeContact() {
    if (!contactModal) return;
    contactModal.classList.remove("is-open");
  }

  for (var ci = 0; ci < contactOpenBtns.length; ci++) {
    contactOpenBtns[ci].addEventListener("click", openContact);
  }
  for (var cj = 0; cj < contactCloseBtns.length; cj++) {
    contactCloseBtns[cj].addEventListener("click", closeContact);
  }
  if (contactModal) {
    contactModal.addEventListener("click", function (e) {
      if (e.target === contactModal) closeContact();
    });
  }

  document.addEventListener("click", function (e) {
    var copyBtn = e.target.closest("[data-copy]");
    if (!copyBtn) return;
    var val = copyBtn.getAttribute("data-copy");
    if (!val) return;
    var orig = copyBtn.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(function () {
        copyBtn.textContent = "已复制 ✓";
        setTimeout(function () {
          copyBtn.textContent = orig;
        }, 1800);
      });
    } else {
      var ta = document.createElement("textarea");
      ta.value = val;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        copyBtn.textContent = "已复制 ✓";
        setTimeout(function () {
          copyBtn.textContent = orig;
        }, 1800);
      } catch (err) {}
      document.body.removeChild(ta);
    }
  });

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* 3. 机场横向对比工具 (/compare/) */
  var compareRoot = document.getElementById("compare-app");
  if (compareRoot && window.AIRPORTS_DATA) {
    var airports = window.AIRPORTS_DATA;
    var map = {};
    airports.forEach(function (a) {
      map[a.slug] = a;
    });

    var selected = ["breezenet", "muguang", "feimaoyun"];
    if (window.location.hash && window.location.hash.length > 1) {
      var fromHash = window.location.hash
        .slice(1)
        .split(",")
        .map(function (s) {
          return s.trim();
        })
        .filter(function (s) {
          return !!map[s];
        });
      if (fromHash.length >= 1) {
        selected = fromHash.slice(0, 4);
      }
    }

    var selectEl = document.getElementById("compare-select");
    var addBtn = document.getElementById("compare-add-btn");
    var resetBtn = document.getElementById("compare-reset-btn");
    var clearBtn = document.getElementById("compare-clear-btn");
    var chipsEl = document.getElementById("compare-chips");
    var outputEl = document.getElementById("compare-output");
    var statusEl = document.getElementById("compare-status");

    function formatCostPerGB(airport) {
      var p = airport.plans && airport.plans[0];
      if (!p || !p.trafficGB) return "尚未核实";
      var eff = p.trafficGB / (p.multiplier || 1);
      var unit = (p.price / eff).toFixed(3);
      var note = p.billingCycle === "pay-as-you-go" ? "（不限时按量包，不可直接与月付混排）" : "（" + p.billingLabel + "基准估算）";
      return "约 ¥" + unit + " / GB " + note;
    }

    function formatPlans(airport) {
      if (!airport.plans || !airport.plans.length) return "尚未核实";
      return airport.plans
        .map(function (p) {
          return p.name + "：¥" + p.price + " / " + p.trafficGB + "GB（" + p.billingLabel + "）";
        })
        .join("<br>");
    }

    function renderCompare() {
      if (selectEl) {
        selectEl.innerHTML =
          '<option value="">选择要加入对比的机场品牌...</option>' +
          airports
            .map(function (a) {
              var disabled = selected.indexOf(a.slug) !== -1 ? " disabled" : "";
              return (
                '<option value="' +
                escapeHtml(a.slug) +
                '"' +
                disabled +
                ">" +
                escapeHtml(a.name) +
                (disabled ? "（已选择）" : "") +
                "</option>"
              );
            })
            .join("");
      }

      if (chipsEl) {
        chipsEl.innerHTML = selected
          .map(function (slug) {
            var a = map[slug];
            return (
              '<span class="compare-chip">' +
              escapeHtml(a.name) +
              '<button type="button" data-remove="' +
              escapeHtml(slug) +
              '" aria-label="移除 ' +
              escapeHtml(a.name) +
              '">&times;</button></span>'
            );
          })
          .join("");
      }

      if (statusEl) {
        statusEl.textContent = "已选择 " + selected.length + " / 4 家候选品牌（建议选择 2 至 4 家进行横向对比）";
      }

      if (!outputEl) return;

      if (selected.length === 0) {
        outputEl.innerHTML =
          '<div class="empty-state"><h3>当前未选择任何对比品牌</h3><p>请从上方下拉框中添加 2 至 4 家机场品牌，或点击“恢复默认对比”快速查看差异。</p></div>';
        return;
      }

      if (selected.length === 1) {
        outputEl.innerHTML =
          '<div class="empty-state"><h3>已选择 1 家品牌（' +
          escapeHtml(map[selected[0]].name) +
          "）</h3><p>请再至少添加 1 家候选品牌以生成多维度横向对比表。</p></div>";
        return;
      }

      var cols = selected.map(function (s) {
        return map[s];
      });

      var rows = [
        {
          label: "起步价格与计费方式",
          render: function (a) {
            return "<strong>" + escapeHtml(a.startingBillingNote || "尚未核实") + "</strong>";
          }
        },
        {
          label: "公开套餐流量结构",
          render: function (a) {
            return formatPlans(a);
          }
        },
        {
          label: "每 GB 参考成本",
          render: function (a) {
            return escapeHtml(formatCostPerGB(a));
          }
        },
        {
          label: "线路架构类型",
          render: function (a) {
            return escapeHtml(a.lineType);
          }
        },
        {
          label: "节点覆盖地区",
          render: function (a) {
            return escapeHtml(a.regions.join("、"));
          }
        },
        {
          label: "支持协议",
          render: function (a) {
            return escapeHtml(a.protocols.join(" / "));
          }
        },
        {
          label: "同时在线设备限制",
          render: function (a) {
            return escapeHtml(a.deviceLimit || "尚未核实");
          }
        },
        {
          label: "AI 服务支持资料",
          render: function (a) {
            return escapeHtml((a.aiSupport || ["尚未核实"]).join("；"));
          }
        },
        {
          label: "流媒体支持资料",
          render: function (a) {
            return escapeHtml((a.streamingSupport || ["尚未核实"]).join("；"));
          }
        },
        {
          label: "主要优点",
          render: function (a) {
            return "<ul>" + a.advantages.map(function (x) { return "<li>" + escapeHtml(x) + "</li>"; }).join("") + "</ul>";
          }
        },
        {
          label: "注意事项与局限",
          render: function (a) {
            return "<ul>" + a.disadvantages.map(function (x) { return "<li>" + escapeHtml(x) + "</li>"; }).join("") + "</ul>";
          }
        },
        {
          label: "资料状态与核验日期",
          render: function (a) {
            var label = a.testStatus === "tested" ? "已实测" : a.testStatus === "official-data" ? "公开资料整理（测速尚未核实）" : "尚未核实";
            return escapeHtml(label + " · " + (a.lastVerified || "尚未核实"));
          }
        },
        {
          label: "深度资料与官网入口",
          render: function (a) {
            var affBtn = a.affiliateUrl
              ? ' <a class="btn btn-sm btn-primary" href="' +
                escapeHtml(a.affiliateUrl) +
                '" target="_blank" rel="noopener noreferrer sponsored">前往官网</a>'
              : "";
            return (
              '<a class="btn btn-sm btn-secondary" href="' +
              rel("review/" + a.slug + "/index.html") +
              '">独立评测</a> <a class="btn btn-sm btn-secondary" href="' +
              rel("airport/" + a.slug + "/index.html") +
              '">资料档案</a>' +
              affBtn
            );
          }
        }
      ];

      var thead =
        "<thead><tr><th style='width:180px;'>对比维度</th>" +
        cols
          .map(function (a) {
            return "<th>" + escapeHtml(a.name) + "</th>";
          })
          .join("") +
        "</tr></thead>";

      var tbody =
        "<tbody>" +
        rows
          .map(function (r) {
            return (
              "<tr><th>" +
              escapeHtml(r.label) +
              "</th>" +
              cols
                .map(function (a) {
                  return "<td>" + r.render(a) + "</td>";
                })
                .join("") +
              "</tr>"
            );
          })
          .join("") +
        "</tbody>";

      outputEl.innerHTML = '<div class="table-wrap"><table>' + thead + tbody + "</table></div>";
    }

    if (addBtn && selectEl) {
      addBtn.addEventListener("click", function () {
        var val = selectEl.value;
        if (!val || !map[val]) return;
        if (selected.length >= 4) {
          alert("最多同时对比 4 家机场品牌，请先移除一家后再添加。");
          return;
        }
        if (selected.indexOf(val) === -1) {
          selected.push(val);
          renderCompare();
        }
      });
    }

    if (chipsEl) {
      chipsEl.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-remove]");
        if (!btn) return;
        var slug = btn.getAttribute("data-remove");
        selected = selected.filter(function (s) {
          return s !== slug;
        });
        renderCompare();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        selected = ["breezenet", "muguang", "feimaoyun"];
        renderCompare();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        selected = [];
        renderCompare();
      });
    }

    renderCompare();
  }

  /* 4. 回到顶部快捷按钮 */
  var topBtn = document.getElementById("back-to-top");
  if (topBtn) {
    window.addEventListener(
      "scroll",
      function () {
        topBtn.classList.toggle("is-visible", window.scrollY > 420);
      },
      { passive: true }
    );
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
