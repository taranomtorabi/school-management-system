document.addEventListener("DOMContentLoaded", function () {

  // تبدیل اعداد فارسی و عربی به انگلیسی
  function toEnglishNumbers(value) {
    return String(value)
      .replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
      .replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
  }

  // پیام موفقیت
  function showMessage(element, message) {
    if (!element) return;
    element.textContent = message;
    element.style.display = "block";
  }

  // -------------------------
  // جستجو و فیلتر کلاس‌ها
  // -------------------------

  const classSearch = document.getElementById("teacherClassSearch");
  const gradeFilter = document.getElementById("teacherGradeFilter");
  const classList = document.getElementById("teacherClassList");
  const classEmpty = document.getElementById("teacherClassEmpty");

  function filterClasses() {
    if (!classList) return;

    const searchValue = classSearch
      ? classSearch.value.trim().toLowerCase()
      : "";

    const gradeValue = gradeFilter ? gradeFilter.value : "";

    const cards = classList.querySelectorAll(".class-card");
    let visibleCount = 0;

    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      const grade = card.dataset.grade || "";

      const matchesSearch = text.includes(searchValue);
      const matchesGrade =
        !gradeValue ||
        gradeValue === "all" ||
        gradeValue === "همه کلاس‌ها" ||
        grade === gradeValue;

      const visible = matchesSearch && matchesGrade;

      card.style.display = visible ? "" : "none";

      if (visible) visibleCount++;
    });

    if (classEmpty) {
      classEmpty.style.display = visibleCount === 0 ? "block" : "none";
    }
  }

  if (classSearch) {
    classSearch.addEventListener("input", filterClasses);
  }

  if (gradeFilter) {
    gradeFilter.addEventListener("change", filterClasses);
  }

  // -------------------------
  // حضور و غیاب
  // -------------------------

  const attendanceBody = document.getElementById("attendanceTableBody");
  const presentCount = document.getElementById("presentCount");
  const absentCount = document.getElementById("absentCount");
  const lateCount = document.getElementById("lateCount");
  const saveAttendanceBtn = document.getElementById("saveAttendanceBtn");
  const attendanceMessage = document.getElementById("attendanceMessage");

  function updateAttendanceCounts() {
    if (!attendanceBody) return;

    const selects = attendanceBody.querySelectorAll(".attendance-status");

    let present = 0;
    let absent = 0;
    let late = 0;

    selects.forEach(select => {
      const value = select.value;

      if (value === "حاضر") present++;
      else if (value === "غایب") absent++;
      else if (value === "تأخیر") late++;
    });

    if (presentCount) presentCount.textContent = present;
    if (absentCount) absentCount.textContent = absent;
    if (lateCount) lateCount.textContent = late;
  }

  if (attendanceBody) {
    attendanceBody.addEventListener("change", function (event) {
      if (event.target.classList.contains("attendance-status")) {
        updateAttendanceCounts();
      }
    });

    updateAttendanceCounts();
  }

  if (saveAttendanceBtn) {
    saveAttendanceBtn.addEventListener("click", function () {
      updateAttendanceCounts();
      showMessage(attendanceMessage, "حضور و غیاب با موفقیت ثبت شد.");
    });
  }

  // -------------------------
  // ثبت نمرات
  // -------------------------

  const gradesBody = document.getElementById("teacherGradesBody");
  const saveGradesBtn = document.getElementById("saveGradesBtn");
  const gradesMessage = document.getElementById("gradesMessage");
  const gradesCount = document.getElementById("gradesCount");

  function updateGradeStatus(input) {
    const row = input.closest("tr");
    if (!row) return;

    const status = row.querySelector(".grade-status");
    if (!status) return;

    const score = Number(toEnglishNumbers(input.value));

    if (input.value.trim() === "" || !Number.isFinite(score)) {
      status.textContent = "ثبت نشده";
      return;
    }

    if (score >= 18) status.textContent = "عالی";
    else if (score >= 15) status.textContent = "خوب";
    else if (score >= 10) status.textContent = "قابل قبول";
    else status.textContent = "نیاز به تلاش";
  }

  function updateGradesCount() {
    if (!gradesBody) return;

    const inputs = gradesBody.querySelectorAll(".score-input");

    if (gradesCount) {
      gradesCount.textContent = inputs.length;
    }

    inputs.forEach(updateGradeStatus);
  }

  if (gradesBody) {
    gradesBody.addEventListener("input", function (event) {
      if (event.target.classList.contains("score-input")) {
        const input = event.target;
        const normalized = toEnglishNumbers(input.value);

        if (input.value !== normalized) {
          input.value = normalized;
        }

        updateGradeStatus(input);
      }
    });

    updateGradesCount();
  }

  if (saveGradesBtn) {
    saveGradesBtn.addEventListener("click", function () {
      if (!gradesBody) return;

      const inputs = gradesBody.querySelectorAll(".score-input");
      let valid = true;

      inputs.forEach(input => {
        const value = input.value.trim();
        const score = Number(toEnglishNumbers(value));

        if (
          value === "" ||
          !Number.isFinite(score) ||
          score < 0 ||
          score > 20
        ) {
          valid = false;
          input.style.borderColor = "#e58b8b";
        } else {
          input.style.borderColor = "";
        }
      });

      if (!valid) {
        showMessage(
          gradesMessage,
          "لطفاً همه نمرات را بین صفر تا ۲۰ وارد کنید."
        );
        if (gradesMessage) gradesMessage.style.color = "#d46d6d";
        return;
      }

      if (gradesMessage) {
        gradesMessage.style.color = "#57977c";
      }

      showMessage(gradesMessage, "نمرات با موفقیت ثبت شدند.");
    });
  }

});