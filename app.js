/* ============================================================
   GreenField University — Enrollment App (Vanilla JS)
   ============================================================ */

(function () {
  'use strict';

  // ---- Credentials ----
  var ACCOUNTS = {
    student: { user: 'student01', pass: 'password123', name: 'Juan Dela Cruz' },
    admin:   { user: 'admin01',   pass: 'admin123',    name: 'Administrator' }
  };

  // ---- DOM refs ----
  var viewLanding      = document.getElementById('view-landing');
  var viewModal        = document.getElementById('view-modal');
  var viewEnrollment   = document.getElementById('view-enrollment');
  var viewStudentDash  = document.getElementById('view-student-dash');
  var viewAdminDash    = document.getElementById('view-admin-dash');

  var btnPortal    = document.getElementById('btn-portal');
  var modalClose   = document.getElementById('modal-close');
  var roleCards    = document.getElementById('role-cards');
  var loginForm    = document.getElementById('login-form');
  var loginTitle   = document.getElementById('login-title');
  var loginBack    = document.getElementById('login-back');
  var loginSubmit  = document.getElementById('login-submit');
  var loginError   = document.getElementById('login-error');

  var cardStudent  = document.getElementById('card-student');
  var cardAdmin    = document.getElementById('card-admin');

  var step1        = document.getElementById('step-1');
  var step2        = document.getElementById('step-2');
  var stepSuccess  = document.getElementById('step-success');
  var formStep1    = document.getElementById('form-step1');
  var btnNext      = document.getElementById('btn-next');
  var btnBackStep  = document.getElementById('btn-back-step');
  var btnSubmit    = document.getElementById('btn-submit');
  var btnRestart   = document.getElementById('btn-restart');
  var logoutBtn    = document.getElementById('logout-btn');

  var dot1   = document.getElementById('dot-1');
  var dot2   = document.getElementById('dot-2');
  var line1  = document.getElementById('line-1');
  var label2 = document.getElementById('label-2');

  var mobileMenuBtn = document.getElementById('mobile-menu-btn');
  var mobileMenu    = document.getElementById('mobile-menu');
  var mainNav       = document.getElementById('main-nav');

  // Student dashboard refs
  var stuDashLogout    = document.getElementById('stu-dash-logout');
  var stuDashName      = document.getElementById('stu-dash-name');
  var stuWelcomeName   = document.getElementById('stu-welcome-name');
  var stuStartEnroll   = document.getElementById('stu-start-enroll');
  var stuEnrollStatus  = document.getElementById('stu-enroll-status');
  var stuEnrollBar     = document.getElementById('stu-enroll-bar');
  var stuApptStatus    = document.getElementById('stu-appt-status');

  // Admin dashboard refs
  var adminDashLogout  = document.getElementById('admin-dash-logout');

  // Calendar refs
  var calPrev   = document.getElementById('cal-prev');
  var calNext   = document.getElementById('cal-next');
  var calMonth  = document.getElementById('cal-month');
  var calGrid   = document.getElementById('cal-grid');
  var timeSlots = document.getElementById('time-slots');
  var slotLabel = document.getElementById('slot-label');

  // ---- State ----
  var selectedRole = '';
  var calDate = new Date(2026, 2);
  var selectedDay  = null;
  var selectedSlot = null;
  var enrollmentCompleted = false;

  var MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var SLOTS  = ['8:00 AM','9:00 AM','10:00 AM','11:00 AM','1:00 PM','2:00 PM','3:00 PM','4:00 PM'];

  // ---- Helpers ----
  function hideAll() {
    viewLanding.classList.add('hidden');
    viewEnrollment.classList.add('hidden');
    viewStudentDash.classList.add('hidden');
    viewAdminDash.classList.add('hidden');
    viewModal.classList.add('hidden');
    viewModal.classList.remove('flex');
  }

  function showView(el) {
    hideAll();
    el.classList.remove('hidden');
  }

  function showBlock(el) { el.classList.remove('hidden'); }
  function hideBlock(el) { el.classList.add('hidden'); }

  // ---- Nav scroll effect ----
  window.addEventListener('scroll', function () {
    if (window.scrollY > 60) {
      mainNav.style.background = '#005f02';
      mainNav.style.boxShadow  = '0 2px 16px rgba(0,0,0,.15)';
    } else {
      mainNav.style.background = 'transparent';
      mainNav.style.boxShadow  = 'none';
    }
  });

  // ---- Mobile menu ----
  mobileMenuBtn.addEventListener('click', function () {
    mobileMenu.classList.toggle('hidden');
  });

  // ---- Modal open / close ----
  btnPortal.addEventListener('click', function () {
    viewModal.classList.remove('hidden');
    viewModal.classList.add('flex');
    showBlock(roleCards);
    hideBlock(loginForm);
    hideBlock(loginError);
  });

  modalClose.addEventListener('click', closeModal);
  viewModal.addEventListener('click', function (e) {
    if (e.target === viewModal) closeModal();
  });

  function closeModal() {
    viewModal.classList.add('hidden');
    viewModal.classList.remove('flex');
    showBlock(roleCards);
    hideBlock(loginForm);
    hideBlock(loginError);
    document.getElementById('login-user').value = '';
    document.getElementById('login-pass').value = '';
  }

  // ---- Role selection ----
  cardStudent.addEventListener('click', function () { pickRole('Student'); });
  cardAdmin.addEventListener('click',   function () { pickRole('Admin'); });

  function pickRole(role) {
    selectedRole = role;
    loginTitle.textContent = role + ' Login';
    hideBlock(roleCards);
    showBlock(loginForm);
    hideBlock(loginError);
    document.getElementById('login-user').value = '';
    document.getElementById('login-pass').value = '';
  }

  loginBack.addEventListener('click', function () {
    hideBlock(loginForm);
    showBlock(roleCards);
    hideBlock(loginError);
  });

  // ---- Login ----
  loginSubmit.addEventListener('click', function () {
    var user = document.getElementById('login-user').value.trim();
    var pass = document.getElementById('login-pass').value.trim();

    if (!user || !pass) {
      showLoginError('Please enter both username and password.');
      return;
    }

    if (selectedRole === 'Student') {
      if (user === ACCOUNTS.student.user && pass === ACCOUNTS.student.pass) {
        closeModal();
        openStudentDashboard();
      } else {
        showLoginError('Invalid credentials. Try student01 / password123');
      }
    } else if (selectedRole === 'Admin') {
      if (user === ACCOUNTS.admin.user && pass === ACCOUNTS.admin.pass) {
        closeModal();
        openAdminDashboard();
      } else {
        showLoginError('Invalid credentials. Try admin01 / admin123');
      }
    }
  });

  function showLoginError(msg) {
    loginError.textContent = msg;
    showBlock(loginError);
    loginError.classList.add('fade-in');
  }

  // ---- Student Dashboard ----
  function openStudentDashboard() {
    showView(viewStudentDash);
    stuDashName.textContent = ACCOUNTS.student.name;
    stuWelcomeName.textContent = ACCOUNTS.student.name;
    updateStudentDashStatus();
    window.scrollTo({ top: 0 });
  }

  function updateStudentDashStatus() {
    if (enrollmentCompleted) {
      stuEnrollStatus.textContent = 'Submitted';
      stuEnrollBar.style.width = '100%';
      stuApptStatus.textContent = 'Scheduled';
    } else {
      stuEnrollStatus.textContent = 'Not Started';
      stuEnrollBar.style.width = '0%';
      stuApptStatus.textContent = 'Not Scheduled';
    }
  }

  stuStartEnroll.addEventListener('click', function () {
    showView(viewEnrollment);
    goToStep(1);
    window.scrollTo({ top: 0 });
  });

  stuDashLogout.addEventListener('click', function () {
    doLogout();
  });

  // ---- Admin Dashboard ----
  function openAdminDashboard() {
    showView(viewAdminDash);
    window.scrollTo({ top: 0 });
  }

  adminDashLogout.addEventListener('click', function () {
    doLogout();
  });

  // ---- Logout ----
  function doLogout() {
    showView(viewLanding);
    enrollmentCompleted = false;
    formStep1.reset();
    selectedDay = null;
    selectedSlot = null;
    document.getElementById('login-user').value = '';
    document.getElementById('login-pass').value = '';
    window.scrollTo({ top: 0 });
  }

  // ---- Enrollment steps ----
  function goToStep(n) {
    hideBlock(step1); hideBlock(step2); hideBlock(stepSuccess);
    if (n === 1) {
      showBlock(step1);
      dot1.className = 'step-dot w-10 h-10 rounded-full bg-brand text-white flex items-center justify-center font-bold text-sm';
      dot2.className = 'step-dot w-10 h-10 rounded-full bg-gray-300 text-gray-500 flex items-center justify-center font-bold text-sm';
      line1.className = 'w-16 sm:w-24 h-0.5 bg-gray-300 mx-1 transition-colors duration-500';
      label2.className = 'text-xs mt-2 font-medium text-gray-400';
    } else if (n === 2) {
      showBlock(step2);
      dot1.className = 'step-dot w-10 h-10 rounded-full bg-brand text-white flex items-center justify-center font-bold text-sm';
      dot2.className = 'step-dot w-10 h-10 rounded-full bg-brand text-white flex items-center justify-center font-bold text-sm scale-110';
      line1.className = 'w-16 sm:w-24 h-0.5 bg-brand mx-1 transition-colors duration-500';
      label2.className = 'text-xs mt-2 font-medium text-brand';
      renderCalendar();
    } else {
      showBlock(stepSuccess);
      enrollmentCompleted = true;
    }
  }

  btnNext.addEventListener('click', function () {
    var inputs = formStep1.querySelectorAll('[required]');
    var valid = true;
    inputs.forEach(function(inp) {
      if (!inp.value.trim()) { valid = false; inp.style.borderColor = '#e74c3c'; }
      else { inp.style.borderColor = ''; }
    });
    if (!valid) return;
    goToStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  btnBackStep.addEventListener('click', function () {
    goToStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  btnSubmit.addEventListener('click', function () {
    if (!selectedDay || !selectedSlot) {
      alert('Please select a date and time slot.');
      return;
    }
    goToStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  btnRestart.addEventListener('click', function () {
    openStudentDashboard();
  });

  logoutBtn.addEventListener('click', function () {
    doLogout();
  });

  // ---- Calendar ----
  function renderCalendar() {
    var y = calDate.getFullYear();
    var m = calDate.getMonth();
    calMonth.textContent = MONTHS[m] + ' ' + y;
    calGrid.innerHTML = '';

    var firstDay  = new Date(y, m, 1).getDay();
    var daysInMonth = new Date(y, m + 1, 0).getDate();
    var today = new Date();

    for (var i = 0; i < firstDay; i++) {
      var blank = document.createElement('div');
      calGrid.appendChild(blank);
    }

    for (var d = 1; d <= daysInMonth; d++) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = d;
      var cellDate = new Date(y, m, d);
      var isWeekend = cellDate.getDay() === 0 || cellDate.getDay() === 6;
      var isPast = cellDate < new Date(today.getFullYear(), today.getMonth(), today.getDate());

      if (isWeekend || isPast) {
        btn.className = 'py-2 rounded-lg text-gray-300 cursor-not-allowed text-sm';
        btn.disabled = true;
      } else {
        btn.className = 'py-2 rounded-lg hover:bg-accent/40 cursor-pointer text-sm font-medium transition';
        if (selectedDay && selectedDay.getTime() === cellDate.getTime()) {
          btn.className += ' bg-brand text-white';
        }
        (function (dd, cd) {
          btn.addEventListener('click', function () {
            selectedDay = cd;
            selectedSlot = null;
            renderCalendar();
            renderSlots();
          });
        })(d, cellDate);
      }
      calGrid.appendChild(btn);
    }
  }

  function renderSlots() {
    timeSlots.innerHTML = '';
    if (!selectedDay) { slotLabel.textContent = 'Select a date above to see time slots'; return; }
    slotLabel.textContent = 'Available slots for ' + MONTHS[selectedDay.getMonth()] + ' ' + selectedDay.getDate() + ', ' + selectedDay.getFullYear();
    SLOTS.forEach(function (s) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = s;
      btn.className = 'slot-btn border-2 border-gray-200 rounded-xl py-3 text-sm font-medium text-gray-700';
      if (selectedSlot === s) btn.classList.add('slot-selected');
      btn.addEventListener('click', function () {
        selectedSlot = s;
        renderSlots();
      });
      timeSlots.appendChild(btn);
    });
  }

  calPrev.addEventListener('click', function () {
    calDate.setMonth(calDate.getMonth() - 1);
    selectedDay = null; selectedSlot = null;
    renderCalendar(); renderSlots();
  });
  calNext.addEventListener('click', function () {
    calDate.setMonth(calDate.getMonth() + 1);
    selectedDay = null; selectedSlot = null;
    renderCalendar(); renderSlots();
  });

  // ---- Smooth scroll for anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        mobileMenu.classList.add('hidden');
      }
    });
  });

})();
