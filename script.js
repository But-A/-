/* =====================================================
   GZA MKVLEVI — INTELLIGENT BOTANICAL SYSTEM 2.0
   Interactive JavaScript Engine
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  /* =========================================
     01. DATABASE
  ========================================= */

  const plantsDatabase = [
    {
      id: 1,
      title: "მცენარეების ბიოლოგია",
      category: "basics",
      icon: "✳",
      description: "გაიგე, როგორ მუშაობს მცენარის ცოცხალი სისტემა.",
      time: "6 წუთი",
      content:
        "მცენარეები რთული ცოცხალი ორგანიზმებია. მათი ძირითადი ნაწილებია ფესვები, ღერო, ფოთლები და ყვავილები.",
      details: [
        "ფესვები — წყლისა და მინერალების შეწოვა.",
        "ღერო — ნივთიერებების ტრანსპორტირება.",
        "ფოთლები — ფოტოსინთეზის მთავარი ადგილი.",
        "ყვავილები — გამრავლების ორგანო.",
      ],
      tip: "მცენარის თითოეული ნაწილი ერთმანეთთან დაკავშირებულ სისტემას ქმნის.",
    },
    {
      id: 2,
      title: "ფოტოსინთეზი",
      category: "basics",
      icon: "☀",
      description: "როგორ გარდაქმნიან მცენარეები მზის ენერგიას.",
      time: "5 წუთი",
      content:
        "ფოტოსინთეზის დროს მცენარე სინათლის ენერგიის გამოყენებით წყლისა და ნახშირორჟანგისგან წარმოქმნის შაქრებს და გამოყოფს ჟანგბადს.",
      details: [
        "სინათლე უზრუნველყოფს ენერგიას.",
        "ქლოროფილი შთანთქავს სინათლეს.",
        "ნახშირორჟანგი ფოთლებში შედის.",
        "წყალი ფესვებიდან მიეწოდება.",
      ],
      tip: "სინათლის ნაკლებობამ შეიძლება შეაფერხოს მცენარის ზრდა.",
    },
    {
      id: 3,
      title: "ნიადაგის სტრუქტურა",
      category: "basics",
      icon: "◈",
      description: "შეისწავლე ნიადაგის შემადგენლობა და ფუნქცია.",
      time: "7 წუთი",
      content:
        "ნიადაგი მცენარის ზრდის გარემოა. მისი სტრუქტურა გავლენას ახდენს წყლის შეკავებაზე, ჰაერის მოძრაობასა და ფესვების განვითარებაზე.",
      details: [
        "ქოქოსის სუბსტრატი — ტენის შენარჩუნება.",
        "პერლიტი — ჰაერის მიმოცვლა.",
        "ქერქი — სტრუქტურის გაუმჯობესება.",
        "კომპოსტი — ორგანული ნივთიერებები.",
      ],
      tip: "სწორი ნიადაგი ყოველთვის დამოკიდებულია მცენარის სახეობაზე.",
    },
    {
      id: 4,
      title: "მცენარის მორწყვა",
      category: "care",
      icon: "◉",
      description: "ისწავლე წყლის სწორი რაოდენობის განსაზღვრა.",
      time: "4 წუთი",
      content:
        "მორწყვა მცენარის მოვლის ერთ-ერთი მნიშვნელოვანი ნაწილია. ზედმეტი წყალი ფესვებში ჟანგბადის ნაკლებობას იწვევს.",
      details: [
        "შეამოწმე ნიადაგის ტენიანობა.",
        "გაითვალისწინე მცენარის სახეობა.",
        "შეამოწმე ქოთნის დრენაჟი.",
        "არ გამოიყენო ერთიანი გრაფიკი ყველა მცენარისთვის.",
      ],
      tip: "მორწყვის საჭიროება ნიადაგის მდგომარეობით განსაზღვრე.",
    },
    {
      id: 5,
      title: "სინათლის მართვა",
      category: "care",
      icon: "☼",
      description: "შეარჩიე მცენარისთვის სწორი განათება.",
      time: "5 წუთი",
      content:
        "სინათლე მცენარის ენერგიის წყაროა. სხვადასხვა მცენარეს განათების განსხვავებული მოთხოვნები აქვს.",
      details: [
        "პირდაპირი მზის სინათლე.",
        "ნათელი არაპირდაპირი სინათლე.",
        "საშუალო განათება.",
        "დაბალი განათება.",
      ],
      tip: "ფოთლების ფერისა და ზრდის ცვლილება განათების შესაფასებლად გამოიყენე.",
    },
    {
      id: 6,
      title: "ჰაერის ტენიანობა",
      category: "care",
      icon: "≋",
      description: "ტენიანობის მნიშვნელობა მცენარის განვითარებაში.",
      time: "5 წუთი",
      content:
        "ჰაერის ტენიანობა განსაკუთრებით მნიშვნელოვანია ტროპიკული მცენარეებისთვის.",
      details: [
        "გამოიყენე ჰიგრომეტრი.",
        "მოერიდე ჰაერის მუდმივ სტაგნაციას.",
        "უზრუნველყავი სათანადო ვენტილაცია.",
        "გაითვალისწინე კონკრეტული სახეობის მოთხოვნები.",
      ],
      tip: "მაღალი ტენიანობა და ცუდი ვენტილაცია სოკოვანი პრობლემების რისკს ზრდის.",
    },
    {
      id: 7,
      title: "მცენარის გადარგვა",
      category: "care",
      icon: "❋",
      description: "როდის და როგორ გადავიტანოთ მცენარე ახალ ქოთანში.",
      time: "8 წუთი",
      content:
        "გადარგვა მცენარეს ახალი სივრცითა და შესაბამისი სუბსტრატით უზრუნველყოფს.",
      details: [
        "შეარჩიე შესაბამისი ზომის ქოთანი.",
        "მოამზადე ახალი სუბსტრატი.",
        "ფრთხილად მოათავსე ფესვები.",
        "შეამოწმე დრენაჟი.",
      ],
      tip: "ზედმეტად დიდი ქოთანი ყოველთვის საუკეთესო არჩევანი არ არის.",
    },
    {
      id: 8,
      title: "ბაღის დაგეგმვა",
      category: "garden",
      icon: "⌘",
      description: "შექმენი ფუნქციური და ესთეტიკური ბაღი.",
      time: "9 წუთი",
      content:
        "ბაღის დაგეგმვისას მნიშვნელოვანია კლიმატი, ნიადაგი, განათება და მცენარეების ერთმანეთთან თავსებადობა.",
      details: [
        "შეაფასე ტერიტორიის განათება.",
        "შეისწავლე ნიადაგი.",
        "შეარჩიე კლიმატთან შესაბამისი მცენარეები.",
        "დაგეგმე მორწყვის სისტემა.",
      ],
      tip: "დაგეგმვა დარგვამდე დაიწყე.",
    },
    {
      id: 9,
      title: "სეზონური დარგვა",
      category: "garden",
      icon: "✿",
      description: "შეარჩიე დარგვის ოპტიმალური დრო.",
      time: "6 წუთი",
      content:
        "დარგვის დრო დამოკიდებულია მცენარის სახეობაზე, კლიმატსა და ადგილობრივ პირობებზე.",
      details: [
        "შეისწავლე თესლის მოთხოვნები.",
        "გაითვალისწინე ტემპერატურა.",
        "შეამოწმე ყინვის რისკი.",
        "დაგეგმე მორწყვის რეჟიმი.",
      ],
      tip: "ყოველთვის გაითვალისწინე კონკრეტული რეგიონის კლიმატი.",
    },
    {
      id: 10,
      title: "ფოთლების დაავადებები",
      category: "health",
      icon: "⊕",
      description: "აღმოაჩინე მცენარის დაზიანების შესაძლო მიზეზები.",
      time: "8 წუთი",
      content:
        "ფოთლების ცვლილება შეიძლება გამოწვეული იყოს წყლის დეფიციტით, ზედმეტი მორწყვით, განათებით, მავნებლებით ან დაავადებებით.",
      details: [
        "დააკვირდი ლაქების ფორმას.",
        "შეამოწმე ფოთლის ორივე მხარე.",
        "შეამოწმე ნიადაგის ტენიანობა.",
        "საჭიროების შემთხვევაში გამოყავი დაზიანებული მცენარე.",
      ],
      tip: "ერთი სიმპტომი ყოველთვის ერთ კონკრეტულ დაავადებას არ ნიშნავს.",
    },
    {
      id: 11,
      title: "მავნებლების კონტროლი",
      category: "health",
      icon: "◎",
      description: "შეისწავლე მცენარის მავნებლების ამოცნობა.",
      time: "7 წუთი",
      content:
        "მცენარის მავნებლების დროული აღმოჩენა დაზიანების გავრცელების შემცირებაში გეხმარება.",
      details: [
        "დაათვალიერე ფოთლები.",
        "შეამოწმე ღეროები.",
        "დააკვირდი წვრილ მწერებს.",
        "გამოიყენე სახეობისთვის შესაბამისი კონტროლის მეთოდი.",
      ],
      tip: "ახალი მცენარეები გარკვეული პერიოდის განმავლობაში სხვა მცენარეებისგან განცალკევებით შეინახე.",
    },
    {
      id: 12,
      title: "მცენარის კვება",
      category: "care",
      icon: "◇",
      description: "მაკრო და მიკროელემენტების მნიშვნელობა.",
      time: "6 წუთი",
      content:
        "მცენარისთვის აუცილებელია სხვადასხვა საკვები ელემენტი, რომლებიც ზრდასა და განვითარებაში მონაწილეობენ.",
      details: [
        "აზოტი — ფოთლების განვითარება.",
        "ფოსფორი — ენერგეტიკული პროცესები.",
        "კალიუმი — მცენარის მრავალი ფიზიოლოგიური ფუნქცია.",
        "მიკროელემენტები — მეტაბოლური პროცესები.",
      ],
      tip: "სასუქის დოზა ყოველთვის მწარმოებლის ინსტრუქციით განსაზღვრე.",
    },
  ];

  /* =========================================
     02. ELEMENTS
  ========================================= */

  const guideGrid = document.getElementById("guideGrid");
  const searchInput = document.getElementById("searchInput");
  const filterButtons = document.getElementById("filterButtons");
  const emptyState = document.getElementById("emptyState");

  if (!guideGrid || !searchInput || !filterButtons) {
    console.error("Botanical Lab: Required HTML elements missing.");
    return;
  }

  let activeFilter = "all";
  let searchTerm = "";
  let favorites = JSON.parse(localStorage.getItem("gza-favorites") || "[]");

  let modal = null;

  /* =========================================
     03. NOTIFICATION SYSTEM
  ========================================= */

  const toast = document.createElement("div");
  toast.className = "botanical-toast";

  Object.assign(toast.style, {
    position: "fixed",
    bottom: "25px",
    right: "25px",
    zIndex: "9999",
    padding: "15px 22px",
    background: "#142d20",
    color: "#b7ff55",
    border: "1px solid rgba(183,255,85,.3)",
    fontSize: "12px",
    opacity: "0",
    transform: "translateY(15px)",
    transition: ".3s",
    pointerEvents: "none",
    maxWidth: "calc(100vw - 40px)",
  });

  document.body.appendChild(toast);

  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(15px)";
    }, 2600);
  }

  /* =========================================
     04. GUIDE RENDER ENGINE
  ========================================= */

  function renderGuides() {
    const filtered = plantsDatabase.filter((item) => {
      const matchesCategory =
        activeFilter === "all" ||
        (activeFilter === "favorites"
          ? favorites.includes(item.id)
          : item.category === activeFilter);

      const text = (
        item.title +
        " " +
        item.description +
        " " +
        item.content
      ).toLowerCase();

      const matchesSearch = text.includes(searchTerm);

      return matchesCategory && matchesSearch;
    });

    guideGrid.innerHTML = "";

    filtered.forEach((item, index) => {
      const card = document.createElement("article");

      card.className = "guide-card";

      card.style.animationDelay = `${index * 45}ms`;

      const isFavorite = favorites.includes(item.id);

      card.innerHTML = `
        <div class="card-number">
          SPECIMEN / ${String(item.id).padStart(3, "0")}
        </div>

        <button
          class="favorite-btn"
          data-favorite="${item.id}"
          aria-label="რჩეულებში დამატება"
          aria-pressed="${isFavorite}"
          style="
            position:absolute;
            top:22px;
            right:22px;
            border:0;
            background:transparent;
            color:${isFavorite ? "#b7ff55" : "#718675"};
            font-size:21px;
            cursor:pointer;
          "
        >
          ${isFavorite ? "♥" : "♡"}
        </button>

        <div class="card-icon">${item.icon}</div>

        <h3>${item.title}</h3>

        <p>${item.description}</p>

        <div class="card-footer">
          <span>${item.time.toUpperCase()}</span>
          <span class="card-arrow">↗</span>
        </div>
      `;

      card.addEventListener("click", (event) => {
        if (event.target.closest(".favorite-btn")) return;
        openArticle(item.id);
      });

      card.querySelector(".favorite-btn").addEventListener("click", (event) => {
        event.stopPropagation();
        toggleFavorite(item.id);
      });

      guideGrid.appendChild(card);
    });

    if (emptyState) {
      emptyState.hidden = filtered.length !== 0;
    }
  }

  /* =========================================
     05. SEARCH ENGINE
  ========================================= */

  searchInput.addEventListener("input", (event) => {
    searchTerm = event.target.value.trim().toLowerCase();
    renderGuides();
  });

  /* =========================================
     06. CATEGORY FILTERS
  ========================================= */

  filterButtons.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-btn");

    if (!button) return;

    activeFilter = button.dataset.filter;

    filterButtons.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.classList.toggle("active", btn === button);
    });

    renderGuides();
  });

  // Favorites filter
  const favoriteFilter = document.createElement("button");

  favoriteFilter.className = "filter-btn";
  favoriteFilter.dataset.filter = "favorites";
  favoriteFilter.textContent = "♥ რჩეულები";

  filterButtons.appendChild(favoriteFilter);

  /* =========================================
     07. FAVORITES SYSTEM
  ========================================= */

  function toggleFavorite(id) {
    if (favorites.includes(id)) {
      favorites = favorites.filter((item) => item !== id);
      showToast("რჩეულებიდან ამოიშალა");
    } else {
      favorites.push(id);
      showToast("დაემატა რჩეულებში ♥");
    }

    localStorage.setItem("gza-favorites", JSON.stringify(favorites));

    renderGuides();
  }

  /* =========================================
     08. ARTICLE MODAL
  ========================================= */

  function createModal() {
    if (modal) return;

    modal = document.createElement("div");
    modal.className = "botanical-modal";

    Object.assign(modal.style, {
      position: "fixed",
      inset: "0",
      zIndex: "9998",
      display: "none",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
      background: "rgba(0,0,0,.82)",
      backdropFilter: "blur(12px)",
    });

    modal.innerHTML = `
      <div class="botanical-modal-content"
        style="
          width:100%;
          max-width:680px;
          max-height:85vh;
          overflow-y:auto;
          padding:35px;
          background:#0b1b13;
          border:1px solid rgba(183,255,85,.25);
          position:relative;
        ">

        <button class="modal-close"
          aria-label="დახურვა"
          style="
            position:absolute;
            top:18px;
            right:20px;
            border:0;
            background:none;
            color:#b7ff55;
            font-size:26px;
            cursor:pointer;
          ">×</button>

        <div class="modal-body"></div>

      </div>
    `;

    document.body.appendChild(modal);

    modal.querySelector(".modal-close").addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
  }

  function openArticle(id) {
    createModal();

    const item = plantsDatabase.find((plant) => plant.id === id);

    if (!item) return;

    const body = modal.querySelector(".modal-body");

    body.innerHTML = `
      <div style="color:#7eaf4e;font:10px monospace;letter-spacing:2px">
        BOTANICAL ARCHIVE / ${String(item.id).padStart(3, "0")}
      </div>

      <div style="font-size:40px;color:#b7ff55;margin:25px 0">
        ${item.icon}
      </div>

      <h2 style="
        color:#edf5e9;
        font-size:clamp(23px,5vw,34px);
        line-height:1.6;
        font-family:'Noto Serif Georgian',serif;
        margin-bottom:18px;
      ">
        ${item.title}
      </h2>

      <p style="
        color:#a1b2a3;
        line-height:2;
        font-size:14px;
      ">
        ${item.content}
      </p>

      <h3 style="color:#b7ff55;margin:28px 0 15px">
        ძირითადი საკითხები
      </h3>

      <div class="article-details">
        ${item.details
          .map(
            (detail) => `
          <div style="
            padding:13px 0;
            border-bottom:1px solid rgba(183,255,85,.12);
            color:#c4d2c5;
            font-size:13px;
            line-height:1.8;
          ">
            <span style="color:#b7ff55">✳</span> ${detail}
          </div>
        `,
          )
          .join("")}
      </div>

      <div style="
        margin-top:25px;
        padding:18px;
        background:#142d20;
        border-left:2px solid #b7ff55;
        color:#b9cbb8;
        font-size:12px;
        line-height:2;
      ">
        <strong style="color:#b7ff55">მკვლევრის რჩევა</strong>
        <p>${item.tip}</p>
      </div>

      <div style="
        margin-top:25px;
        display:flex;
        gap:12px;
        flex-wrap:wrap;
      ">
        <button class="article-favorite"
          style="
            padding:13px 18px;
            background:#b7ff55;
            color:#07130e;
            border:0;
            cursor:pointer;
            font-weight:600;
          ">
          ${favorites.includes(id) ? "♥ რჩეულია" : "♡ რჩეულებში დამატება"}
        </button>

        <button class="article-copy"
          style="
            padding:13px 18px;
            background:transparent;
            border:1px solid rgba(183,255,85,.3);
            color:#b7ff55;
            cursor:pointer;
          ">
          ტექსტის კოპირება ↗
        </button>
      </div>
    `;

    body.querySelector(".article-favorite").addEventListener("click", () => {
      toggleFavorite(id);
      openArticle(id);
    });

    body.querySelector(".article-copy").addEventListener("click", async () => {
      const text = [item.title, item.content, ...item.details, item.tip].join(
        "\n\n",
      );

      try {
        await navigator.clipboard.writeText(text);
        showToast("ტექსტი დაკოპირდა!");
      } catch {
        showToast("კოპირება ვერ მოხერხდა");
      }
    });

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;

    modal.style.display = "none";
    document.body.style.overflow = "";
  }

  /* =========================================
     09. SMART PLANT DIAGNOSTIC
  ========================================= */

  function createDiagnostic() {
    const section = document.createElement("section");

    section.className = "diagnostic-section";

    Object.assign(section.style, {
      padding: "75px 7%",
      background: "#0b1c13",
      borderTop: "1px solid rgba(183,255,85,.15)",
      borderBottom: "1px solid rgba(183,255,85,.15)",
    });

    section.innerHTML = `
      <div style="max-width:1100px;margin:auto">

        <div class="section-label">
          <span>07</span> / SMART PLANT DIAGNOSTIC
        </div>

        <h2 style="
          margin:25px 0;
          color:#edf5e9;
          font:500 clamp(26px,4vw,43px)/1.6 'Noto Serif Georgian',serif;
        ">
          გაიგე, რას გეუბნება <em style="color:#b7ff55;font-style:normal">
          შენი მცენარე.</em>
        </h2>

        <p style="
          color:#91a493;
          font-size:13px;
          line-height:2;
          margin-bottom:25px;
        ">
          აირჩიე სიმპტომი და მიიღე პირველადი მოვლის რეკომენდაცია.
        </p>

        <div style="max-width:650px">

          <select id="plantSymptom"
            style="
              width:100%;
              padding:17px;
              color:#edf5e9;
              background:#10251a;
              border:1px solid rgba(183,255,85,.3);
              font-size:13px;
              outline:none;
            ">
            <option value="">აირჩიე სიმპტომი...</option>
            <option value="yellow">ფოთლები ყვითლდება</option>
            <option value="dry">ფოთლების წვერები შრება</option>
            <option value="fall">ფოთლები ცვივა</option>
            <option value="spots">ფოთლებზე ლაქებია</option>
            <option value="growth">მცენარე აღარ იზრდება</option>
            <option value="soft">ღერო რბილდება</option>
          </select>

          <button id="diagnoseButton"
            style="
              margin-top:15px;
              width:100%;
              padding:16px;
              border:0;
              background:#b7ff55;
              color:#07130e;
              font-weight:700;
              cursor:pointer;
            ">
            დაიწყე დიაგნოსტიკა ↗
          </button>

          <div id="diagnosticResult"
            aria-live="polite"
            style="
              display:none;
              margin-top:20px;
              padding:22px;
              background:#142d20;
              border-left:2px solid #b7ff55;
              color:#b9cbb8;
              font-size:13px;
              line-height:2;
            ">
          </div>

        </div>
      </div>
    `;

    const guide = document.getElementById("guide");

    if (guide) {
      guide.insertAdjacentElement("afterend", section);
    }

    const recommendations = {
      yellow: {
        title: "ფოთლების გაყვითლება",
        text: "შესაძლო მიზეზებია ზედმეტი მორწყვა, წყლის ნაკლებობა, განათების პრობლემა ან საკვები ელემენტების დეფიციტი. შეამოწმე ნიადაგის ტენიანობა, დრენაჟი და განათება.",
      },
      dry: {
        title: "ფოთლების წვერების გამოშრობა",
        text: "შესაძლო მიზეზებია არათანაბარი მორწყვა, დაბალი ტენიანობა, მარილების დაგროვება ან გარემოს სტრესი. შეამოწმე ნიადაგი და წყლის ხარისხი.",
      },
      fall: {
        title: "ფოთლების ცვენა",
        text: "შესაძლო მიზეზებია ტემპერატურის ცვლილება, განათების ნაკლებობა, მორწყვის პრობლემა ან ბუნებრივი დაბერება. შეაფასე, რომელი ფოთლები ცვივა და როდის დაიწყო პროცესი.",
      },
      spots: {
        title: "ფოთლების ლაქები",
        text: "ლაქები შეიძლება გამოწვეული იყოს სოკოვანი ან ბაქტერიული პრობლემებით, მავნებლებით ან მზის დამწვრობით. შეამოწმე ლაქების გავრცელება და ფოთლების ორივე მხარე.",
      },
      growth: {
        title: "ზრდის შეფერხება",
        text: "შეამოწმე სინათლე, ფესვების მდგომარეობა, ნიადაგი, სეზონი და საკვები ნივთიერებები. ზრდის შენელება ზოგჯერ მცენარის ბუნებრივი სეზონური ციკლიცაა.",
      },
      soft: {
        title: "ღეროს დარბილება",
        text: "ეს შეიძლება მიუთითებდეს ქსოვილების დაზიანებაზე ან ფესვების ლპობაზე, განსაკუთრებით ზედმეტი ტენიანობის პირობებში. შეამოწმე ფესვები და დრენაჟი.",
      },
    };

    section.querySelector("#diagnoseButton").addEventListener("click", () => {
      const symptom = section.querySelector("#plantSymptom").value;
      const result = section.querySelector("#diagnosticResult");

      if (!symptom) {
        showToast("ჯერ აირჩიე სიმპტომი");
        return;
      }

      const data = recommendations[symptom];

      result.innerHTML = `
        <div style="color:#b7ff55;font-size:17px;margin-bottom:10px">
          ✳ ${data.title}
        </div>
        ${data.text}
        <p style="margin-top:15px;color:#829985;font-size:11px">
          ეს არის პირველადი შეფასება და არა დაავადების ზუსტი დიაგნოზი.
          თუ მდგომარეობა უარესდება, მიმართე მცენარეთა სპეციალისტს.
        </p>
      `;

      result.style.display = "block";
    });
  }

  /* =========================================
     10. DAILY CHECKLIST
  ========================================= */

  const checklistTasks = [
    "შეამოწმე მცენარეების ფოთლები.",
    "შეაფასე ნიადაგის ტენიანობა.",
    "შეამოწმე განათების პირობები.",
    "დაათვალიერე მცენარის ღეროები.",
    "შეამოწმე მავნებლების არსებობა.",
  ];

  const checklist = document.getElementById("checklist");
  const progressText = document.getElementById("progressText");
  const progressFill = document.getElementById("progressFill");

  const today = new Date().toLocaleDateString("en-CA");

  const savedChecklist = JSON.parse(
    localStorage.getItem("gza-checklist") || "{}",
  );

  let completedTasks =
    savedChecklist.date === today ? savedChecklist.tasks || [] : [];

  function renderChecklist() {
    if (!checklist) return;

    checklist.innerHTML = "";

    checklistTasks.forEach((task, index) => {
      const completed = completedTasks.includes(index);

      const label = document.createElement("label");

      label.className = `check-item ${completed ? "completed" : ""}`;

      label.innerHTML = `
        <input type="checkbox"
          ${completed ? "checked" : ""}
          data-task="${index}">
        <span>${task}</span>
      `;

      checklist.appendChild(label);
    });

    updateProgress();
  }

  function updateProgress() {
    const count = completedTasks.length;
    const percentage = (count / checklistTasks.length) * 100;

    if (progressText) {
      progressText.textContent = `${count} / ${checklistTasks.length} შესრულებულია`;
    }

    if (progressFill) {
      progressFill.style.width = `${percentage}%`;
    }

    if (count === checklistTasks.length) {
      showToast("შესანიშნავია! დღევანდელი კვლევა დასრულებულია ✳");
    }
  }

  if (checklist) {
    checklist.addEventListener("change", (event) => {
      const checkbox = event.target;

      if (!checkbox.matches("[data-task]")) return;

      const index = Number(checkbox.dataset.task);

      if (checkbox.checked) {
        if (!completedTasks.includes(index)) {
          completedTasks.push(index);
        }
      } else {
        completedTasks = completedTasks.filter((item) => item !== index);
      }

      localStorage.setItem(
        "gza-checklist",
        JSON.stringify({
          date: today,
          tasks: completedTasks,
        }),
      );

      renderChecklist();
    });

    renderChecklist();
  }

  /* =========================================
     11. MOBILE NAVIGATION
  ========================================= */

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", (event) => {
      if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* =========================================
     12. SCROLL PROGRESS
  ========================================= */

  const scrollBar = document.createElement("div");

  Object.assign(scrollBar.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "0%",
    height: "2px",
    background: "#b7ff55",
    zIndex: "10001",
    boxShadow: "0 0 10px #b7ff55",
    pointerEvents: "none",
  });

  document.body.appendChild(scrollBar);

  let scrollScheduled = false;

  window.addEventListener(
    "scroll",
    () => {
      if (scrollScheduled) return;

      scrollScheduled = true;

      requestAnimationFrame(() => {
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;

        const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;

        scrollBar.style.width = `${progress}%`;

        scrollScheduled = false;
      });
    },
    { passive: true },
  );

  /* =========================================
     13. BACK TO TOP
  ========================================= */

  const topButton = document.createElement("button");

  topButton.innerHTML = "↑";
  topButton.setAttribute("aria-label", "გვერდის დასაწყისში დაბრუნება");

  Object.assign(topButton.style, {
    position: "fixed",
    bottom: "25px",
    left: "25px",
    width: "43px",
    height: "43px",
    border: "1px solid rgba(183,255,85,.35)",
    background: "#10251a",
    color: "#b7ff55",
    fontSize: "22px",
    cursor: "pointer",
    zIndex: "100",
    opacity: "0",
    visibility: "hidden",
    transition: ".3s",
  });

  document.body.appendChild(topButton);

  topButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  window.addEventListener(
    "scroll",
    () => {
      const visible = window.scrollY > 500;

      topButton.style.opacity = visible ? "1" : "0";
      topButton.style.visibility = visible ? "visible" : "hidden";
    },
    { passive: true },
  );

  /* =========================================
     14. KEYBOARD SHORTCUTS
  ========================================= */

  document.addEventListener("keydown", (event) => {
    const typing = ["INPUT", "TEXTAREA", "SELECT"].includes(
      document.activeElement.tagName,
    );

    if (event.key === "Escape") {
      closeModal();
    }

    if (event.key === "/" && !typing) {
      event.preventDefault();
      searchInput.focus();
    }

    if (event.key === "Enter" && !typing && event.target === document.body) {
      document.getElementById("guide")?.scrollIntoView({
        behavior: "smooth",
      });
    }
  });

  /* =========================================
     15. ACTIVE NAVIGATION
  ========================================= */

  const navigationSections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          document.querySelectorAll(".nav-links a").forEach((link) => {
            const active = link.getAttribute("href") === `#${entry.target.id}`;

            link.classList.toggle("current-section", active);
          });
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px",
      },
    );

    navigationSections.forEach((section) => observer.observe(section));
  }

  /* =========================================
     16. REVEAL ANIMATIONS
  ========================================= */

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      },
    );

    document
      .querySelectorAll(
        ".intro, .feature-section, .season-card, .about-section",
      )
      .forEach((element) => {
        element.style.opacity = "0";
        element.style.transform = "translateY(25px)";
        element.style.transition = "opacity .7s ease, transform .7s ease";

        revealObserver.observe(element);
      });

    const revealStyle = document.createElement("style");

    revealStyle.textContent = `
      .revealed {
        opacity:1 !important;
        transform:translateY(0) !important;
      }

      .nav-links a.current-section {
        color:#b7ff55;
      }

      .favorite-btn:hover {
        transform:scale(1.2);
      }
    `;

    document.head.appendChild(revealStyle);
  }

  /* =========================================
     17. INITIALIZE SYSTEM
  ========================================= */

  renderGuides();

  createDiagnostic();

  console.log(
    "%c GZA MKVLEVI — BOTANICAL LAB ONLINE ",
    "background:#b7ff55;color:#07130e;padding:10px;font-weight:bold",
  );

  console.log("Botanical database:", plantsDatabase.length, "articles");
  console.log("Interactive systems initialized.");
});
