(() => {
  const data = window.LICENSE_GUIDE_DATA;
  const updatedBadge = document.getElementById("updatedBadge");
  const summary = document.getElementById("countrySummary");
  const accordion = document.getElementById("countryAccordion");

  updatedBadge.textContent = `최종 업데이트 · ${data.updatedAt} 기준`;

  summary.innerHTML = `
    <div class="summary-chip">
      <strong>${data.totalCountries}개국</strong>
      <span>인정 국가 수</span>
    </div>
    <div class="summary-chip">
      <strong>총 ${data.totalRegions}개 지역</strong>
      <span>세부 인정 지역 포함</span>
    </div>
  `;

  data.regions.forEach((region, index) => {
    const item = document.createElement("div");
    item.className = "accordion-item";

    const button = document.createElement("button");
    button.className = "accordion-toggle";
    button.type = "button";
    button.setAttribute("aria-expanded", index === 0 ? "true" : "false");
    button.setAttribute("aria-controls", `region-panel-${index}`);
    button.innerHTML = `
      <span class="accordion-title">
        <strong>${region.name} ${region.countriesCount}개국</strong>
        <span>${region.regionsCount}개 지역</span>
      </span>
      <span class="chevron" aria-hidden="true">⌄</span>
    `;

    const panel = document.createElement("div");
    panel.className = "accordion-panel";
    panel.id = `region-panel-${index}`;
    if (index !== 0) panel.hidden = true;
    panel.innerHTML = `<p class="country-text">${region.countries}</p>`;

    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      panel.hidden = open;
    });

    item.append(button, panel);
    accordion.appendChild(item);
  });

  if (data.specialNotes?.length) {
    const note = document.createElement("div");
    note.className = "notice";
    note.style.background = "#f3f7ff";
    note.style.border = "1px solid #d9e4fa";
    note.innerHTML = `
      <strong>개별 국가 유의사항</strong>
      <p>${data.specialNotes.join("<br>")}</p>
    `;
    accordion.after(note);
  }

  const shareBtn = document.getElementById("shareBtn");
  const copyBtn = document.getElementById("copyBtn");
  const status = document.getElementById("shareStatus");

  const shareData = {
    title: document.title,
    text: "대구운전면허시험장 영문 운전면허증 이용 안내",
    url: location.href
  };

  shareBtn.addEventListener("click", async () => {
    status.textContent = "";
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        status.textContent = "공유 창을 열었습니다.";
      } else {
        await navigator.clipboard.writeText(location.href);
        status.textContent = "이 기기에서는 공유 기능 대신 링크를 복사했습니다.";
      }
    } catch (err) {
      if (err?.name !== "AbortError") {
        status.textContent = "공유에 실패했습니다. 링크 복사를 이용해 주세요.";
      }
    }
  });

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      status.textContent = "링크를 복사했습니다.";
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = location.href;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
      status.textContent = "링크를 복사했습니다.";
    }
  });
})();
