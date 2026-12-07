document.addEventListener('DOMContentLoaded', function () {

    // ==================================
    // 1. Student Management
    // ==================================

    const studentSearch = document.querySelector(
        '.dashboard-main input[placeholder="جستجوی نام دانش‌آموز..."]'
    );

    const studentFilters = document.querySelectorAll(
        '.dashboard-main section.bg-white select'
    );

    const studentTable = document.querySelector(
        '.dashboard-main table tbody'
    );

    if (studentSearch && studentFilters.length >= 2 && studentTable) {

        const gradeFilter = studentFilters[0];
        const statusFilter = studentFilters[1];

        const studentRows = Array.from(
            studentTable.querySelectorAll('tr')
        );

        function normalizeText(value) {
            return value.trim()
                .replace(/ي/g, 'ی')
                .replace(/ك/g, 'ک')
                .toLowerCase();
        }

        function filterStudents() {
            const searchValue = normalizeText(studentSearch.value);
            const selectedGrade = gradeFilter.value;
            const selectedStatus = statusFilter.value;

            let visibleCount = 0;

            studentRows.forEach(function (row) {
                const cells = row.querySelectorAll('td');

                if (cells.length < 5) return;

                const name = normalizeText(cells[0].textContent);
                const code = normalizeText(cells[1].textContent);
                const grade = cells[2].textContent.trim();
                const status = cells[4].textContent.trim();

                const matchesSearch =
                    name.includes(searchValue) ||
                    code.includes(searchValue);

                const matchesGrade =
                    selectedGrade === 'همه پایه‌ها' ||
                    grade === selectedGrade;

                const matchesStatus =
                    selectedStatus === 'همه وضعیت‌ها' ||
                    status.includes(selectedStatus);

                const visible =
                    matchesSearch && matchesGrade && matchesStatus;

                row.hidden = !visible;

                if (visible) visibleCount++;
            });

            let message = studentTable.querySelector('.no-students-message');

            if (visibleCount === 0) {
                if (!message) {
                    message = document.createElement('tr');
                    message.className = 'no-students-message';
                    message.innerHTML = `
                        <td colspan="6" class="p-6 text-center text-gray-500">
                            دانش‌آموزی با این مشخصات پیدا نشد.
                        </td>
                    `;
                    studentTable.appendChild(message);
                }
            } else if (message) {
                message.remove();
            }
        }

        studentSearch.addEventListener('input', filterStudents);
        gradeFilter.addEventListener('change', filterStudents);
        statusFilter.addEventListener('change', filterStudents);
    }


    // ==================================
    // 2. Teacher Management
    // ==================================

    const teacherSearch = document.getElementById('teacherSearch');
    const subjectFilter = document.getElementById('subjectFilter');
    const teacherStatusFilter = document.getElementById('statusFilter');
    const teacherList = document.getElementById('teacherList');

    if (
        teacherSearch &&
        subjectFilter &&
        teacherStatusFilter &&
        teacherList
    ) {

        const teacherCards = Array.from(
            teacherList.querySelectorAll('.teacher-card')
        );

        function filterTeachers() {

            const searchValue = normalizeTeacherText(teacherSearch.value);
            const selectedSubject = subjectFilter.value;
            const selectedStatus = teacherStatusFilter.value;

            let visibleCount = 0;

            teacherCards.forEach(function (card) {

                const name = normalizeTeacherText(
                    card.querySelector('h4')?.textContent || ''
                );

                const subject = card.dataset.subject || '';
                const status = card.dataset.status || '';

                const matchesSearch = name.includes(searchValue);

                const matchesSubject =
                    selectedSubject === '' ||
                    subject === selectedSubject;

                const matchesStatus =
                    selectedStatus === '' ||
                    status === selectedStatus;

                const visible =
                    matchesSearch && matchesSubject && matchesStatus;

                card.hidden = !visible;

                if (visible) visibleCount++;
            });

            let emptyMessage = teacherList.querySelector(
                '.no-teachers-message'
            );

            if (visibleCount === 0) {

                if (!emptyMessage) {
                    emptyMessage = document.createElement('div');
                    emptyMessage.className =
                        'no-teachers-message col-span-full text-center text-gray-500 p-8';

                    emptyMessage.textContent =
                        'معلمی با این مشخصات پیدا نشد.';

                    teacherList.appendChild(emptyMessage);
                }

            } else if (emptyMessage) {
                emptyMessage.remove();
            }
        }

        function normalizeTeacherText(value) {
            return value.trim()
                .replace(/ي/g, 'ی')
                .replace(/ك/g, 'ک')
                .toLowerCase();
        }

        teacherSearch.addEventListener('input', filterTeachers);
        subjectFilter.addEventListener('change', filterTeachers);
        teacherStatusFilter.addEventListener('change', filterTeachers);
    }
    // ==================================
    // 3. Class Management
    // ==================================

    const classSearch = document.getElementById('classSearch');
    const gradeFilter = document.getElementById('gradeFilter');
    const classStatusFilter = document.getElementById('classStatusFilter');
    const classList = document.getElementById('classList');
    const addClassBtn = document.getElementById('addClassBtn');

    if (classSearch && gradeFilter && classStatusFilter && classList) {

        function normalizeClassText(value) {
            return value.trim()
                .replace(/ي/g, 'ی')
                .replace(/ك/g, 'ک')
                .toLowerCase();
        }

        function filterClasses() {
            const search = normalizeClassText(classSearch.value);
            const grade = gradeFilter.value;
            const status = classStatusFilter.value;

            const cards = classList.querySelectorAll('.class-card');
            let visibleCount = 0;

            cards.forEach(card => {
                const name = normalizeClassText(
                    card.querySelector('h4')?.textContent || ''
                );

                const cardGrade = card.dataset.grade || '';
                const cardStatus = card.dataset.status || '';

                const matches =
                    name.includes(search) &&
                    (!grade || cardGrade === grade) &&
                    (!status || cardStatus === status);

                card.hidden = !matches;

                if (matches) visibleCount++;
            });

            let message = classList.querySelector('.no-classes-message');

            if (visibleCount === 0) {
                if (!message) {
                    message = document.createElement('div');
                    message.className =
                        'no-classes-message col-span-full text-center text-gray-500 p-8';
                    message.textContent =
                        'کلاسی با این مشخصات پیدا نشد.';
                    classList.appendChild(message);
                }
            } else if (message) {
                message.remove();
            }
        }

        classSearch.addEventListener('input', filterClasses);
        gradeFilter.addEventListener('change', filterClasses);
        classStatusFilter.addEventListener('change', filterClasses);

        // مشاهده جزئیات کلاس
        classList.addEventListener('click', function(event) {
            const button = event.target.closest('[data-action="view"]');

            if (!button) return;

            const card = button.closest('.class-card');
            if (!card) return;

            const details = card.innerText
                .replace('مشاهده جزئیات کلاس', '')
                .trim();

            alert(details);
        });

        // افزودن کلاس آزمایشی
        if (addClassBtn) {
            addClassBtn.addEventListener('click', function() {
                const name = prompt('نام کلاس جدید را وارد کنید:');
                if (!name || !name.trim()) return;

                const grade = prompt(
                    'پایه کلاس را وارد کنید:\nهفتم، هشتم، نهم، دهم، یازدهم یا دوازدهم'
                );

                const allowedGrades = [
                    'هفتم', 'هشتم', 'نهم',
                    'دهم', 'یازدهم', 'دوازدهم'
                ];

                if (!allowedGrades.includes(grade)) {
                    alert('پایه واردشده معتبر نیست.');
                    return;
                }

                const card = document.createElement('article');
                card.className = 'class-card p-5';
                card.dataset.grade = grade;
                card.dataset.status = 'active';

                const title = document.createElement('h4');
                title.className = 'font-bold mt-5';
                title.textContent = name.trim();

                const description = document.createElement('p');
                description.className = 'text-xs text-gray-400 mt-2';
                description.textContent = `پایه ${grade}`;
                const icon = document.createElement('div');
                icon.className = 'class-icon bg-purple-50';
                icon.textContent = '📘';

                const status = document.createElement('span');
                status.className =
                    'text-xs bg-green-50 text-green-600 px-3 py-1.5 rounded-lg';
                status.textContent = 'فعال';

                const top = document.createElement('div');
                top.className = 'flex justify-between items-start';
                top.append(icon, status);

                const info = document.createElement('div');
                info.className =
                    'border-t border-gray-100 mt-5 pt-4 space-y-3 text-sm';
                info.textContent = 'اطلاعات این کلاس هنوز ثبت نشده است.';

                const viewButton = document.createElement('button');
                viewButton.className = 'class-secondary w-full mt-5';
                viewButton.dataset.action = 'view';
                viewButton.textContent = 'مشاهده جزئیات کلاس';

                card.append(top, title, description, info, viewButton);
                classList.appendChild(card);

                filterClasses();
                alert('کلاس جدید به فهرست آزمایشی اضافه شد.');
            });
        }
    }
// ==================================
    // 4. Class Schedule
    // ==================================

    const scheduleButton = document.getElementById('scheduleAddBellBtn');
    const scheduleBody = document.getElementById('scheduleTableBody');

    if (scheduleButton && scheduleBody) {

        const summaryCount = document.querySelector(
            '.schedule-summary .schedule-info-card:nth-child(2) h3'
        );

        function updateBellCount() {
            if (summaryCount) {
                summaryCount.textContent = scheduleBody.rows.length;
            }
        }

        // ویرایش درس با کلیک روی خانه جدول
        scheduleBody.addEventListener('click', function(event) {
            const cell = event.target.closest('td');

            if (!cell || cell.cellIndex === 0) return;

            const currentValue = cell.textContent.trim();
            const newValue = prompt(
                'نام درس را وارد کنید:',
                currentValue === '—' ? '' : currentValue
            );

            if (newValue === null) return;

            cell.textContent = newValue.trim() || '—';
        });

        // افزودن زنگ جدید
        scheduleButton.addEventListener('click', function() {

            const bellName = prompt('عنوان زنگ جدید را وارد کنید:');
            if (!bellName || !bellName.trim()) return;

            const bellTime = prompt(
                'ساعت زنگ را وارد کنید:\nمثلاً 12:00 تا 12:45'
            );

            if (!bellTime || !bellTime.trim()) return;

            const row = document.createElement('tr');

            const timeCell = document.createElement('td');
            timeCell.textContent = bellName.trim();

            const lineBreak = document.createElement('br');
            timeCell.appendChild(lineBreak);

            const timeText = document.createTextNode(bellTime.trim());
            timeCell.appendChild(timeText);

            row.appendChild(timeCell);

            // پنج روز آموزشی
            for (let i = 0; i < 5; i++) {
                const cell = document.createElement('td');
                cell.textContent = '—';
                row.appendChild(cell);
            }

            scheduleBody.appendChild(row);
            updateBellCount();

            alert('زنگ جدید به برنامه اضافه شد.');
        });

        updateBellCount();
    }
// ==================================
    // 5. Grades Management
    // ==================================

    const gradesSearch = document.getElementById('gradesSearch');
    const gradesClassFilter = document.getElementById('gradesClassFilter');
    const gradesSearchBtn = document.getElementById('gradesSearchBtn');
    const gradesTableBody = document.getElementById('gradesTableBody');

    if (gradesSearch && gradesClassFilter && gradesTableBody) {

        const rows = Array.from(gradesTableBody.querySelectorAll('tr'));

        const selectedName = document.getElementById('selectedStudentName');
        const detailCards = document.querySelectorAll(
            '.grade-details-grid .grade-detail-card'
        );

        function normalizeGradeText(value) {
            return value.trim()
                .replace(/ي/g, 'ی')
                .replace(/ك/g, 'ک')
                .toLowerCase();
        }

        // جست‌وجو و فیلتر
        function filterGrades() {
            const search = normalizeGradeText(gradesSearch.value);
            const selectedClass = gradesClassFilter.value;

            let count = 0;

            rows.forEach(row => {
                const cells = row.querySelectorAll('td');

                const name = normalizeGradeText(cells[0].textContent);
                const studentClass = normalizeGradeText(cells[1].textContent);

                const matchesName = name.includes(search);

                const selectedcLassText=
                normalizeGradeText(selectedClass)
                .replace('کلاس','');
                const matchesClass =
                !selectedClass ||
                    selectedClass === 'همه کلاس‌ها' ||
    
                    studentClass.includes(selectedClassText);

                const visible = matchesName && matchesClass;

                row.hidden = !visible;

                if (visible) count++;
            });

            let message = gradesTableBody.querySelector('.no-grades-message');

            if (count === 0) {
                if (!message) {
                    message = document.createElement('tr');
                    message.className = 'no-grades-message';

                    const cell = document.createElement('td');
                    cell.colSpan = 8;
                    cell.className = 'p-6 text-center text-gray-500';
                    cell.textContent = 'دانش‌آموزی با این مشخصات پیدا نشد.';

                    message.appendChild(cell);
                    gradesTableBody.appendChild(message);
                }
            } else if (message) {
                message.remove();
            }
        }

        gradesSearch.addEventListener('input', filterGrades);
        gradesClassFilter.addEventListener('change', filterGrades);

        if (gradesSearchBtn) {
            gradesSearchBtn.addEventListener('click', filterGrades);
        }

        // انتخاب دانش‌آموز و به‌روزرسانی خلاصه کارنامه
        gradesTableBody.addEventListener('click', function(event) {
            const row = event.target.closest('tr');

            if (!row || row.classList.contains('no-grades-message')) return;

            const cells = row.querySelectorAll('td');
            if (cells.length < 8) return;

            const subjects = [
                { name: 'ریاضی', score: parseFloat(cells[2].textContent.replace(',', '.')) },
                { name: 'علوم', score: parseFloat(cells[3].textContent.replace(',', '.')) },
                { name: 'فارسی', score: parseFloat(cells[4].textContent.replace(',', '.')) },
                { name: 'زبان', score: parseFloat(cells[5].textContent.replace(',', '.')) }
            ];

            if (selectedName) {
                selectedName.textContent = cells[0].textContent.trim();
            }

            if (detailCards.length >= 4) {
                const best = subjects.reduce((a, b) =>
                    a.score >= b.score ? a : b
                );

                const weakest = subjects.reduce((a, b) =>
                    a.score <= b.score ? a : b
                );

                detailCards[0].querySelector('h3').textContent =
                    cells[6].textContent.trim();

                detailCards[1].querySelector('h3').textContent = best.name;

                detailCards[2].querySelector('h3').textContent = weakest.name;

                detailCards[3].querySelector('h3').textContent =
                    cells[7].textContent.trim();
            }
        });
    }
   // ==================================
    // Reports Management
    // ==================================

    const reportPeriodFilter = document.getElementById('reportPeriodFilter');
    const reportGradeFilter = document.getElementById('reportGradeFilter');
    const downloadReportBtn = document.getElementById('downloadReportBtn');

    if (reportPeriodFilter && reportGradeFilter) {

        // تغییر بازه زمانی در عنوان نمودارها
        reportPeriodFilter.addEventListener('change', function () {
            document.querySelectorAll('.chart-period').forEach(item => {
                item.textContent = this.value;
            });
        });

        // فیلتر کلاس‌ها بر اساس پایه
        reportGradeFilter.addEventListener('change', function () {
            const selectedGrade = this.value;

            const classItems = document.querySelectorAll(
                '.class-performance-item'
            );

            classItems.forEach(item => {
                const className = item.querySelector('.class-info strong').textContent;

                item.hidden =
                    selectedGrade !== 'همه پایه‌ها' &&
                    !className.includes(selectedGrade);
            });
        });
    }

    // چاپ گزارش
    if (downloadReportBtn) {
        downloadReportBtn.addEventListener('click', function () {
            window.print();
        });
    } 
});