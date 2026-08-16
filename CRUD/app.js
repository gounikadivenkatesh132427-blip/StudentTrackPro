/**
 * EduTrack Pro - Advanced CRUD Management System
 * Web Development Minor Project
 * Core Logic, State Management, Data Persistence, Analytics & UI Controllers
 */

(function () {
  'use strict';

  // --- Constants & Storage Keys ---
  const STORAGE_KEYS = {
    STUDENTS: 'edutrack_students_v1',
    TRASH: 'edutrack_trash_v1',
    THEME: 'edutrack_theme_preference',
    VIEW_MODE: 'edutrack_view_mode'
  };

  // --- Seed Data for Instant Demonstration ---
  const DEFAULT_STUDENTS = [
    {
      id: 'std_001',
      fullName: 'Aarav Sharma',
      email: 'aarav.sharma@university.edu',
      phone: '+91 98765 43210',
      rollNo: 'CS-2024-001',
      department: 'Computer Science',
      gpa: 9.80,
      enrollmentYear: '2024',
      status: 'Active',
      avatarColor: 'theme-indigo',
      skills: ['Python', 'Data Structures', 'React', 'TypeScript'],
      notes: 'Rank 1 in Data Structures hackathon. Working on NLP project.',
      createdAt: '2024-08-10T09:30:00.000Z',
      updatedAt: '2024-08-12T14:20:00.000Z'
    },
    {
      id: 'std_002',
      fullName: 'Priya Patel',
      email: 'priya.patel@university.edu',
      phone: '+91 98765 43211',
      rollNo: 'DS-2024-015',
      department: 'Data Science & AI',
      gpa: 9.63,
      enrollmentYear: '2024',
      status: 'Active',
      avatarColor: 'theme-cyan',
      skills: ['Machine Learning', 'Python', 'SQL', 'PyTorch'],
      notes: 'Published a research paper on predictive healthcare models.',
      createdAt: '2024-08-11T10:15:00.000Z',
      updatedAt: '2024-08-11T10:15:00.000Z'
    },
    {
      id: 'std_003',
      fullName: 'Rohan Verma',
      email: 'rohan.verma@university.edu',
      phone: '+91 98765 43212',
      rollNo: 'IT-2023-088',
      department: 'Information Tech',
      gpa: 8.63,
      enrollmentYear: '2023',
      status: 'Active',
      avatarColor: 'theme-emerald',
      skills: ['Cybersecurity', 'Linux', 'Networking', 'Docker'],
      notes: 'Lead security coordinator for college tech fest.',
      createdAt: '2023-09-01T11:00:00.000Z',
      updatedAt: '2024-02-15T16:45:00.000Z'
    },
    {
      id: 'std_004',
      fullName: 'Ananya Deshmukh',
      email: 'ananya.deshmukh@university.edu',
      phone: '+91 98765 43213',
      rollNo: 'EC-2023-024',
      department: 'Electronics & Comm',
      gpa: 9.45,
      enrollmentYear: '2023',
      status: 'Active',
      avatarColor: 'theme-purple',
      skills: ['Embedded Systems', 'IoT', 'C++', 'VLSI'],
      notes: 'Working on smart agriculture sensor prototype.',
      createdAt: '2023-09-02T13:30:00.000Z',
      updatedAt: '2024-01-20T08:15:00.000Z'
    },
    {
      id: 'std_005',
      fullName: 'Vikramaditya Roy',
      email: 'vikram.roy@university.edu',
      phone: '+91 98765 43214',
      rollNo: 'ME-2022-009',
      department: 'Mechanical Eng',
      gpa: 7.75,
      enrollmentYear: '2022',
      status: 'On Leave',
      avatarColor: 'theme-amber',
      skills: ['AutoCAD', 'SolidWorks', 'Thermodynamics', 'Robotics'],
      notes: 'Industrial internship semester at automotive manufacturing plant.',
      createdAt: '2022-08-20T10:00:00.000Z',
      updatedAt: '2024-06-10T12:00:00.000Z'
    },
    {
      id: 'std_006',
      fullName: 'Sneha Kulkarni',
      email: 'sneha.kulkarni@university.edu',
      phone: '+91 98765 43215',
      rollNo: 'BA-2022-102',
      department: 'Business Admin',
      gpa: 9.88,
      enrollmentYear: '2022',
      status: 'Graduated',
      avatarColor: 'theme-rose',
      skills: ['Financial Analysis', 'Marketing Strategy', 'Excel', 'Leadership'],
      notes: 'Dean’s Honor list valedictorian for batch 2022-2026.',
      createdAt: '2022-08-15T09:00:00.000Z',
      updatedAt: '2024-07-25T17:30:00.000Z'
    },
    {
      id: 'std_007',
      fullName: 'Kabir Mehta',
      email: 'kabir.mehta@university.edu',
      phone: '+91 98765 43216',
      rollNo: 'BE-2024-055',
      department: 'Bioengineering',
      gpa: 7.12,
      enrollmentYear: '2024',
      status: 'Active',
      avatarColor: 'theme-emerald',
      skills: ['Bioinformatics', 'Genetics', 'MATLAB', 'R'],
      notes: 'Undergraduate researcher in computational genomics.',
      createdAt: '2024-08-14T11:45:00.000Z',
      updatedAt: '2024-08-14T11:45:00.000Z'
    },
    {
      id: 'std_008',
      fullName: 'Devika Nair',
      email: 'devika.nair@university.edu',
      phone: '+91 98765 43217',
      rollNo: 'CS-2023-077',
      department: 'Computer Science',
      gpa: 9.13,
      enrollmentYear: '2023',
      status: 'Active',
      avatarColor: 'theme-indigo',
      skills: ['Cloud Computing', 'AWS', 'Node.js', 'PostgreSQL'],
      notes: 'Certified AWS Solutions Architect Associate.',
      createdAt: '2023-09-05T14:10:00.000Z',
      updatedAt: '2024-03-10T11:20:00.000Z'
    },
    {
      id: 'std_009',
      fullName: 'Arjun Singhania',
      email: 'arjun.singhania@university.edu',
      phone: '+91 98765 43218',
      rollNo: 'DS-2024-082',
      department: 'Data Science & AI',
      gpa: 4.88,
      enrollmentYear: '2024',
      status: 'Probation',
      avatarColor: 'theme-rose',
      skills: ['Python Basics', 'Statistical Analysis'],
      notes: 'Assigned academic peer mentoring program.',
      createdAt: '2024-08-15T08:00:00.000Z',
      updatedAt: '2024-08-15T08:00:00.000Z'
    }
  ];

  // --- State Store ---
  const state = {
    students: [],
    trash: [],
    selectedIds: new Set(),
    filters: {
      search: '',
      department: 'all',
      status: 'all',
      gpa: 'all'
    },
    sortBy: 'name_asc',
    pagination: {
      currentPage: 1,
      pageSize: 10
    },
    viewMode: 'table', // 'table' or 'grid'
    activeModal: null,
    editingStudentId: null,
    viewingStudentId: null,
    deletingStudentId: null,
    pendingImportData: null
  };

  // --- DOM Elements Cache ---
  const DOM = {};

  function cacheDOM() {
    DOM.html = document.documentElement;
    DOM.themeToggleBtn = document.getElementById('themeToggleBtn');
    DOM.trashBtn = document.getElementById('trashBtn');
    DOM.trashCountBadge = document.getElementById('trashCountBadge');
    DOM.addNewStudentBtn = document.getElementById('addNewStudentBtn');

    DOM.dataMenuBtn = document.getElementById('dataMenuBtn');
    DOM.dataMenuDropdown = document.getElementById('dataMenuDropdown');
    DOM.exportCsvBtn = document.getElementById('exportCsvBtn');
    DOM.exportJsonBtn = document.getElementById('exportJsonBtn');
    DOM.importJsonBtn = document.getElementById('importJsonBtn');
    DOM.resetDemoBtn = document.getElementById('resetDemoBtn');

    // KPIs
    DOM.kpiTotalStudents = document.getElementById('kpiTotalStudents');
    DOM.kpiActiveStudents = document.getElementById('kpiActiveStudents');
    DOM.kpiActivePct = document.getElementById('kpiActivePct');
    DOM.kpiAvgGpa = document.getElementById('kpiAvgGpa');
    DOM.kpiGpaRating = document.getElementById('kpiGpaRating');
    DOM.kpiTotalDepts = document.getElementById('kpiTotalDepts');
    DOM.kpiTopDept = document.getElementById('kpiTopDept');

    // Toolbar
    DOM.searchInput = document.getElementById('searchInput');
    DOM.searchClearBtn = document.getElementById('searchClearBtn');
    DOM.deptFilter = document.getElementById('deptFilter');
    DOM.statusFilter = document.getElementById('statusFilter');
    DOM.gpaFilter = document.getElementById('gpaFilter');
    DOM.sortBy = document.getElementById('sortBy');
    DOM.viewTableBtn = document.getElementById('viewTableBtn');
    DOM.viewGridBtn = document.getElementById('viewGridBtn');
    DOM.printReportBtn = document.getElementById('printReportBtn');

    // Filters Bar & Bulk
    DOM.activeFiltersBar = document.getElementById('activeFiltersBar');
    DOM.activeFilterTags = document.getElementById('activeFilterTags');
    DOM.clearAllFiltersBtn = document.getElementById('clearAllFiltersBtn');
    DOM.bulkActionBar = document.getElementById('bulkActionBar');
    DOM.selectedCount = document.getElementById('selectedCount');
    DOM.bulkStatusSelect = document.getElementById('bulkStatusSelect');
    DOM.bulkDeleteBtn = document.getElementById('bulkDeleteBtn');
    DOM.deselectAllBtn = document.getElementById('deselectAllBtn');

    // Data Containers
    DOM.tableViewContainer = document.getElementById('tableViewContainer');
    DOM.gridViewContainer = document.getElementById('gridViewContainer');
    DOM.emptyStateContainer = document.getElementById('emptyStateContainer');
    DOM.emptyStateMessage = document.getElementById('emptyStateMessage');
    DOM.emptyResetBtn = document.getElementById('emptyResetBtn');
    DOM.emptyAddBtn = document.getElementById('emptyAddBtn');
    DOM.studentsTableBody = document.getElementById('studentsTableBody');
    DOM.selectAllCheckbox = document.getElementById('selectAllCheckbox');

    // Pagination
    DOM.paginationWrapper = document.getElementById('paginationWrapper');
    DOM.paginationStart = document.getElementById('paginationStart');
    DOM.paginationEnd = document.getElementById('paginationEnd');
    DOM.paginationTotal = document.getElementById('paginationTotal');
    DOM.pageSizeSelect = document.getElementById('pageSizeSelect');
    DOM.paginationButtons = document.getElementById('paginationButtons');

    // Showcase
    DOM.deptDistributionList = document.getElementById('deptDistributionList');
    DOM.gpaTiersList = document.getElementById('gpaTiersList');

    // Modals
    DOM.studentModal = document.getElementById('studentModal');
    DOM.studentForm = document.getElementById('studentForm');
    DOM.studentId = document.getElementById('studentId');
    DOM.modalTitle = document.getElementById('modalTitle');
    DOM.modalSubtitle = document.getElementById('modalSubtitle');
    DOM.saveBtnText = document.getElementById('saveBtnText');
    DOM.gpaPreviewBadge = document.getElementById('gpaPreviewBadge');

    DOM.detailModal = document.getElementById('detailModal');
    DOM.detailContentContainer = document.getElementById('detailContentContainer');
    DOM.detailPrintBtn = document.getElementById('detailPrintBtn');
    DOM.detailDeleteBtn = document.getElementById('detailDeleteBtn');
    DOM.detailEditBtn = document.getElementById('detailEditBtn');

    DOM.trashModal = document.getElementById('trashModal');
    DOM.trashStatusText = document.getElementById('trashStatusText');
    DOM.trashListContainer = document.getElementById('trashListContainer');
    DOM.restoreAllTrashBtn = document.getElementById('restoreAllTrashBtn');
    DOM.emptyTrashBtn = document.getElementById('emptyTrashBtn');

    DOM.importModal = document.getElementById('importModal');
    DOM.fileDropZone = document.getElementById('fileDropZone');
    DOM.jsonFileInput = document.getElementById('jsonFileInput');
    DOM.browseFileBtn = document.getElementById('browseFileBtn');
    DOM.importFilePreview = document.getElementById('importFilePreview');
    DOM.importFileName = document.getElementById('importFileName');
    DOM.importRecordCount = document.getElementById('importRecordCount');
    DOM.clearImportFileBtn = document.getElementById('clearImportFileBtn');
    DOM.confirmImportBtn = document.getElementById('confirmImportBtn');

    DOM.confirmDeleteModal = document.getElementById('confirmDeleteModal');
    DOM.confirmDeleteTitle = document.getElementById('confirmDeleteTitle');
    DOM.confirmDeleteMessage = document.getElementById('confirmDeleteMessage');
    DOM.executeDeleteBtn = document.getElementById('executeDeleteBtn');

    DOM.toastContainer = document.getElementById('toastContainer');
  }

  // --- Persistence & Storage Helper ---
  const Storage = {
    load() {
      try {
        const storedStudents = localStorage.getItem(STORAGE_KEYS.STUDENTS);
        state.students = storedStudents ? JSON.parse(storedStudents) : [...DEFAULT_STUDENTS];

        const storedTrash = localStorage.getItem(STORAGE_KEYS.TRASH);
        state.trash = storedTrash ? JSON.parse(storedTrash) : [];

        const storedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
        DOM.html.setAttribute('data-theme', storedTheme);

        const storedView = localStorage.getItem(STORAGE_KEYS.VIEW_MODE) || 'table';
        state.viewMode = storedView;
      } catch (err) {
        console.error('Failed to load from localStorage:', err);
        state.students = [...DEFAULT_STUDENTS];
        state.trash = [];
      }
    },

    save() {
      try {
        localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(state.students));
        localStorage.setItem(STORAGE_KEYS.TRASH, JSON.stringify(state.trash));
      } catch (err) {
        console.error('Failed to save to localStorage:', err);
        showToast('Storage Error', 'Unable to persist data to localStorage.', 'error');
      }
    },

    saveTheme(theme) {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
      DOM.html.setAttribute('data-theme', theme);
    },

    saveViewMode(view) {
      localStorage.setItem(STORAGE_KEYS.VIEW_MODE, view);
      state.viewMode = view;
    },

    resetToDemo() {
      state.students = JSON.parse(JSON.stringify(DEFAULT_STUDENTS));
      state.trash = [];
      state.selectedIds.clear();
      this.save();
      renderApp();
      showToast('Database Reset', 'Demo student records loaded successfully.', 'info');
    }
  };

  // --- Helper Functions ---
  function generateId(prefix = 'std_') {
    return prefix + Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
  }

  function getInitials(name) {
    if (!name) return 'ST';
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function formatGpa(val) {
    const num = parseFloat(val);
    return isNaN(num) ? '0.00' : num.toFixed(2);
  }

  function getGpaClass(gpa) {
    const num = parseFloat(gpa);
    // Converted to 10-point CGPA thresholds
    if (num >= 9.25) return 'gpa-honors';
    if (num >= 7.5) return 'gpa-first';
    if (num >= 5.0) return 'gpa-second';
    return 'gpa-needs-help';
  }

  function getStatusClass(status) {
    switch (status) {
      case 'Active': return 'status-active';
      case 'On Leave': return 'status-leave';
      case 'Graduated': return 'status-graduated';
      case 'Probation': return 'status-probation';
      default: return 'status-active';
    }
  }

  function formatDate(isoString) {
    if (!isoString) return '-';
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return isoString;
    }
  }

  function formatDateTime(isoString) {
    if (!isoString) return '-';
    try {
      const date = new Date(isoString);
      return date.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit'
      });
    } catch {
      return isoString;
    }
  }

  // --- Toast Notification Engine ---
  function showToast(title, message, type = 'info', duration = 3500) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let iconName = 'info';
    if (type === 'success') iconName = 'check-circle';
    if (type === 'error') iconName = 'alert-octagon';
    if (type === 'warning') iconName = 'alert-triangle';

    toast.innerHTML = `
      <i data-lucide="${iconName}" class="toast-icon"></i>
      <div class="toast-content">
        <h4 class="toast-title">${escapeHtml(title)}</h4>
        <p class="toast-desc">${escapeHtml(message)}</p>
      </div>
      <button class="toast-close" aria-label="Close notification"><i data-lucide="x"></i></button>
    `;

    DOM.toastContainer.appendChild(toast);
    lucide.createIcons({ root: toast });

    const closeBtn = toast.querySelector('.toast-close');
    const dismiss = () => {
      toast.classList.add('toast-exit');
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 200);
    };

    closeBtn.addEventListener('click', dismiss);
    setTimeout(dismiss, duration);
  }

  // --- CRUD Operations ---

  /**
   * CREATE: Adds a new student object
   */
  function createStudent(formData) {
    // Unique roll check
    const existing = state.students.find(
      s => s.rollNo.trim().toLowerCase() === formData.rollNo.trim().toLowerCase()
    );
    if (existing) {
      showToast('Validation Error', `Roll Number "${formData.rollNo}" already exists.`, 'error');
      return false;
    }

    const now = new Date().toISOString();
    const newStudent = {
      id: generateId('std_'),
      fullName: formData.fullName.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      rollNo: formData.rollNo.trim().toUpperCase(),
      department: formData.department,
      gpa: parseFloat(parseFloat(formData.gpa).toFixed(2)),
      enrollmentYear: formData.enrollmentYear,
      status: formData.status,
      avatarColor: formData.avatarColor || 'theme-indigo',
      skills: formData.skills ? formData.skills.split(',').map(s => s.trim()).filter(Boolean) : [],
      notes: formData.notes.trim(),
      createdAt: now,
      updatedAt: now
    };

    state.students.unshift(newStudent);
    Storage.save();
    renderApp();
    showToast('Student Created', `${newStudent.fullName} added successfully.`, 'success');
    return true;
  }

  /**
   * READ: Returns filtered, sorted & paginated students
   */
  function getFilteredAndSortedStudents() {
    let result = [...state.students];

    // 1. Text Search Filter
    if (state.filters.search) {
      const q = state.filters.search.toLowerCase().trim();
      result = result.filter(student => {
        return (
          student.fullName.toLowerCase().includes(q) ||
          student.rollNo.toLowerCase().includes(q) ||
          student.email.toLowerCase().includes(q) ||
          student.department.toLowerCase().includes(q) ||
          (student.skills && student.skills.some(skill => skill.toLowerCase().includes(q))) ||
          (student.notes && student.notes.toLowerCase().includes(q))
        );
      });
    }

    // 2. Department Filter
    if (state.filters.department !== 'all') {
      result = result.filter(s => s.department === state.filters.department);
    }

    // 3. Status Filter
    if (state.filters.status !== 'all') {
      result = result.filter(s => s.status === state.filters.status);
    }

    // 4. GPA Filter
    if (state.filters.gpa !== 'all') {
      result = result.filter(s => {
        const gpa = s.gpa;
        switch (state.filters.gpa) {
          case 'honors': return gpa >= 3.7;
          case 'firstClass': return gpa >= 3.0 && gpa < 3.7;
          case 'secondClass': return gpa >= 2.0 && gpa < 3.0;
          case 'needsHelp': return gpa < 2.0;
          default: return true;
        }
      });
    }

    // 5. Sorting
    result.sort((a, b) => {
      switch (state.sortBy) {
        case 'name_asc': return a.fullName.localeCompare(b.fullName);
        case 'name_desc': return b.fullName.localeCompare(a.fullName);
        case 'gpa_desc': return b.gpa - a.gpa;
        case 'gpa_asc': return a.gpa - b.gpa;
        case 'date_desc': return new Date(b.createdAt) - new Date(a.createdAt);
        case 'date_asc': return new Date(a.createdAt) - new Date(b.createdAt);
        case 'roll_asc': return a.rollNo.localeCompare(b.rollNo);
        default: return 0;
      }
    });

    return result;
  }

  /**
   * UPDATE: Modifies an existing student record
   */
  function updateStudent(id, formData) {
    const index = state.students.findIndex(s => s.id === id);
    if (index === -1) {
      showToast('Error', 'Student record not found.', 'error');
      return false;
    }

    // Unique roll check against other students
    const existing = state.students.find(
      s => s.id !== id && s.rollNo.trim().toLowerCase() === formData.rollNo.trim().toLowerCase()
    );
    if (existing) {
      showToast('Validation Error', `Roll Number "${formData.rollNo}" is taken by another student.`, 'error');
      return false;
    }

    const current = state.students[index];
    state.students[index] = {
      ...current,
      fullName: formData.fullName.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      rollNo: formData.rollNo.trim().toUpperCase(),
      department: formData.department,
      gpa: parseFloat(parseFloat(formData.gpa).toFixed(2)),
      enrollmentYear: formData.enrollmentYear,
      status: formData.status,
      avatarColor: formData.avatarColor || current.avatarColor,
      skills: formData.skills ? formData.skills.split(',').map(s => s.trim()).filter(Boolean) : [],
      notes: formData.notes.trim(),
      updatedAt: new Date().toISOString()
    };

    Storage.save();
    renderApp();
    showToast('Record Updated', `Profile for ${state.students[index].fullName} updated.`, 'success');
    return true;
  }

  /**
   * UPDATE STATUS INLINE: Cycles or sets status directly
   */
  function cycleStudentStatus(id) {
    const student = state.students.find(s => s.id === id);
    if (!student) return;

    const statuses = ['Active', 'On Leave', 'Graduated', 'Probation'];
    const currentIndex = statuses.indexOf(student.status);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];

    student.status = nextStatus;
    student.updatedAt = new Date().toISOString();
    Storage.save();
    renderApp();
    showToast('Status Changed', `${student.fullName} is now "${nextStatus}".`, 'info');
  }

  /**
   * DELETE (Soft Delete / Move to Trash)
   */
  function softDeleteStudent(id) {
    const index = state.students.findIndex(s => s.id === id);
    if (index === -1) return;

    const student = state.students.splice(index, 1)[0];
    student.deletedAt = new Date().toISOString();
    state.trash.unshift(student);
    state.selectedIds.delete(id);

    Storage.save();
    renderApp();
    showToast('Moved to Trash', `${student.fullName} moved to Recycle Bin.`, 'warning');
  }

  /**
   * DELETE (Permanent Purge)
   */
  function permanentDeleteStudent(id) {
    state.students = state.students.filter(s => s.id !== id);
    state.trash = state.trash.filter(s => s.id !== id);
    state.selectedIds.delete(id);

    Storage.save();
    renderApp();
    showToast('Permanently Deleted', 'Student record removed from storage.', 'error');
  }

  /**
   * RESTORE from Trash
   */
  function restoreStudentFromTrash(id) {
    const index = state.trash.findIndex(s => s.id === id);
    if (index === -1) return;

    const student = state.trash.splice(index, 1)[0];
    delete student.deletedAt;
    student.updatedAt = new Date().toISOString();
    state.students.unshift(student);

    Storage.save();
    renderApp();
    renderTrashModal();
    showToast('Restored', `${student.fullName} restored to active records.`, 'success');
  }

  /**
   * BULK OPERATIONS
   */
  function bulkDeleteSelected() {
    if (state.selectedIds.size === 0) return;
    const count = state.selectedIds.size;

    const toTrash = [];
    const remaining = [];

    state.students.forEach(student => {
      if (state.selectedIds.has(student.id)) {
        student.deletedAt = new Date().toISOString();
        toTrash.push(student);
      } else {
        remaining.push(student);
      }
    });

    state.students = remaining;
    state.trash.unshift(...toTrash);
    state.selectedIds.clear();

    Storage.save();
    renderApp();
    showToast('Bulk Delete', `Moved ${count} students to Recycle Bin.`, 'warning');
  }

  function bulkChangeStatus(newStatus) {
    if (state.selectedIds.size === 0 || !newStatus) return;

    let modifiedCount = 0;
    const now = new Date().toISOString();

    state.students.forEach(student => {
      if (state.selectedIds.has(student.id)) {
        student.status = newStatus;
        student.updatedAt = now;
        modifiedCount++;
      }
    });

    state.selectedIds.clear();
    DOM.bulkStatusSelect.value = '';
    Storage.save();
    renderApp();
    showToast('Bulk Status Updated', `Set status to "${newStatus}" for ${modifiedCount} students.`, 'success');
  }

  // --- Form Validation Helper ---
  function validateStudentForm(form) {
    let isValid = true;

    const fullNameInput = form.fullName;
    const emailInput = form.email;
    const rollNoInput = form.rollNo;
    const deptInput = form.department;
    const gpaInput = form.gpa;

    // Reset error messages
    form.querySelectorAll('.form-error').forEach(el => el.textContent = '');
    form.querySelectorAll('.form-input, .form-select').forEach(el => el.classList.remove('input-error'));

    // Name Validation
    if (!fullNameInput.value.trim() || fullNameInput.value.trim().length < 2) {
      document.getElementById('fullNameError').textContent = 'Please enter a valid full name (min 2 chars).';
      fullNameInput.classList.add('input-error');
      isValid = false;
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
      document.getElementById('emailError').textContent = 'Please enter a valid email address.';
      emailInput.classList.add('input-error');
      isValid = false;
    }

    // Roll No Validation
    if (!rollNoInput.value.trim()) {
      document.getElementById('rollNoError').textContent = 'Roll / Student ID number is required.';
      rollNoInput.classList.add('input-error');
      isValid = false;
    }

    // Dept Validation
    if (!deptInput.value) {
      document.getElementById('departmentError').textContent = 'Please select a department.';
      deptInput.classList.add('input-error');
      isValid = false;
    }

    // GPA Validation
    const gpaNum = parseFloat(gpaInput.value);
    if (isNaN(gpaNum) || gpaNum < 0 || gpaNum > 10.0) {
      document.getElementById('gpaError').textContent = 'CGPA must be between 0.00 and 10.00.';
      gpaInput.classList.add('input-error');
      isValid = false;
    }

    return isValid;
  }

  // --- Rendering UI ---

  function renderApp() {
    renderKPIs();
    renderDataView();
    renderAnalyticsShowcase();
    renderTrashBadge();
    renderActiveFiltersBar();
    renderBulkBar();
  }

  function renderKPIs() {
    const total = state.students.length;
    const active = state.students.filter(s => s.status === 'Active').length;
    const activePct = total > 0 ? Math.round((active / total) * 100) : 0;

    let avgGpa = 0;
    if (total > 0) {
      const sum = state.students.reduce((acc, s) => acc + (parseFloat(s.gpa) || 0), 0);
      avgGpa = (sum / total).toFixed(2);
    }

    // Departments count & top department
    const deptCounts = {};
    state.students.forEach(s => {
      deptCounts[s.department] = (deptCounts[s.department] || 0) + 1;
    });
    const uniqueDepts = Object.keys(deptCounts).length;
    let topDept = '-';
    let maxCount = 0;
    for (const [dept, count] of Object.entries(deptCounts)) {
      if (count > maxCount) {
        maxCount = count;
        topDept = dept;
      }
    }

    DOM.kpiTotalStudents.textContent = total;
    DOM.kpiActiveStudents.textContent = active;
    DOM.kpiActivePct.innerHTML = `<i data-lucide="arrow-up-right"></i> ${activePct}% of Total`;
    DOM.kpiAvgGpa.textContent = avgGpa;
    DOM.kpiTotalDepts.textContent = uniqueDepts;
    DOM.kpiTopDept.innerHTML = `<i data-lucide="layers"></i> Top: ${topDept}`;

    // Rating Label
    if (avgGpa >= 3.7) {
      DOM.kpiGpaRating.innerHTML = '<i data-lucide="sparkles"></i> Honors Tier (High)';
    } else if (avgGpa >= 3.0) {
      DOM.kpiGpaRating.innerHTML = '<i data-lucide="check"></i> Good Standing';
    } else {
      DOM.kpiGpaRating.innerHTML = '<i data-lucide="info"></i> Standard Average';
    }

    lucide.createIcons({ root: document.querySelector('.kpi-grid') });
  }

  function renderDataView() {
    const filtered = getFilteredAndSortedStudents();
    const totalRecords = filtered.length;

    // View toggle state
    if (state.viewMode === 'grid') {
      DOM.tableViewContainer.style.display = 'none';
      DOM.gridViewContainer.style.display = 'grid';
      DOM.viewTableBtn.classList.remove('active');
      DOM.viewGridBtn.classList.add('active');
    } else {
      DOM.tableViewContainer.style.display = 'block';
      DOM.gridViewContainer.style.display = 'none';
      DOM.viewTableBtn.classList.add('active');
      DOM.viewGridBtn.classList.remove('active');
    }

    // Empty state check
    if (totalRecords === 0) {
      DOM.tableViewContainer.style.display = 'none';
      DOM.gridViewContainer.style.display = 'none';
      DOM.emptyStateContainer.style.display = 'flex';
      DOM.paginationWrapper.style.display = 'none';

      if (state.filters.search || state.filters.department !== 'all' || state.filters.status !== 'all' || state.filters.gpa !== 'all') {
        DOM.emptyStateMessage.textContent = 'No student records match the active search or filters.';
      } else {
        DOM.emptyStateMessage.textContent = 'Your database is currently empty. Click "Add Student" to create your first record.';
      }
      lucide.createIcons({ root: DOM.emptyStateContainer });
      return;
    }

    DOM.emptyStateContainer.style.display = 'none';
    DOM.paginationWrapper.style.display = 'flex';

    // Pagination slice
    const totalPages = Math.ceil(totalRecords / state.pagination.pageSize) || 1;
    if (state.pagination.currentPage > totalPages) {
      state.pagination.currentPage = totalPages;
    }

    const startIndex = (state.pagination.currentPage - 1) * state.pagination.pageSize;
    const endIndex = Math.min(startIndex + state.pagination.pageSize, totalRecords);
    const paginatedItems = filtered.slice(startIndex, endIndex);

    // Update Pagination Info
    DOM.paginationStart.textContent = totalRecords === 0 ? 0 : startIndex + 1;
    DOM.paginationEnd.textContent = endIndex;
    DOM.paginationTotal.textContent = totalRecords;
    renderPaginationButtons(totalPages);

    // Render Table or Grid
    if (state.viewMode === 'table') {
      renderTableView(paginatedItems);
    } else {
      renderGridView(paginatedItems);
    }

    // Check all checkbox sync
    const allOnPageSelected = paginatedItems.length > 0 && paginatedItems.every(s => state.selectedIds.has(s.id));
    DOM.selectAllCheckbox.checked = allOnPageSelected;
  }

  function renderTableView(items) {
    DOM.studentsTableBody.innerHTML = items.map(student => {
      const isSelected = state.selectedIds.has(student.id);
      const initials = getInitials(student.fullName);
      const gpaClass = getGpaClass(student.gpa);
      const statusClass = getStatusClass(student.status);

      const skillsHtml = student.skills && student.skills.length > 0
        ? student.skills.slice(0, 3).map(skill => `<span class="skill-tag">${escapeHtml(skill)}</span>`).join('') +
          (student.skills.length > 3 ? `<span class="skill-tag-more">+${student.skills.length - 3}</span>` : '')
        : '<span class="skill-tag-more">-</span>';

      return `
        <tr class="${isSelected ? 'row-selected' : ''}" data-student-id="${student.id}">
          <td class="td-checkbox">
            <input type="checkbox" class="custom-checkbox row-checkbox" data-id="${student.id}" ${isSelected ? 'checked' : ''} aria-label="Select ${escapeHtml(student.fullName)}">
          </td>
          <td>
            <div class="student-cell">
              <div class="student-avatar ${student.avatarColor || 'theme-indigo'}">
                <span>${initials}</span>
                <span class="avatar-status-dot ${statusClass}"></span>
              </div>
              <div class="student-meta">
                <span class="student-name" data-action="view" data-id="${student.id}">${escapeHtml(student.fullName)}</span>
                <span class="student-email">${escapeHtml(student.email)}</span>
              </div>
            </div>
          </td>
          <td>
            <span class="roll-chip">${escapeHtml(student.rollNo)}</span>
          </td>
          <td>
            <span class="dept-badge">${escapeHtml(student.department)}</span>
          </td>
          <td>
            <span class="gpa-pill ${gpaClass}">
              <i data-lucide="award"></i> ${formatGpa(student.gpa)}
            </span>
          </td>
          <td>
            <span class="status-pill ${statusClass}" data-action="cycle-status" data-id="${student.id}" title="Click to cycle status">
              <span class="status-dot"></span> ${escapeHtml(student.status)}
            </span>
          </td>
          <td>
            <div class="skills-tags-row">
              ${skillsHtml}
            </div>
          </td>
          <td class="text-right">
            <div class="action-buttons-group">
              <button class="btn-table-action action-view" data-action="view" data-id="${student.id}" title="View Details">
                <i data-lucide="eye"></i>
              </button>
              <button class="btn-table-action action-edit" data-action="edit" data-id="${student.id}" title="Edit Profile">
                <i data-lucide="edit-2"></i>
              </button>
              <button class="btn-table-action action-delete" data-action="delete" data-id="${student.id}" title="Delete Record">
                <i data-lucide="trash-2"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    lucide.createIcons({ root: DOM.studentsTableBody });
  }

  function renderGridView(items) {
    DOM.gridViewContainer.innerHTML = items.map(student => {
      const isSelected = state.selectedIds.has(student.id);
      const initials = getInitials(student.fullName);
      const gpaClass = getGpaClass(student.gpa);
      const statusClass = getStatusClass(student.status);

      const skillsHtml = student.skills && student.skills.length > 0
        ? student.skills.map(skill => `<span class="skill-tag">${escapeHtml(skill)}</span>`).join('')
        : '<span class="skill-tag-more">No skills specified</span>';

      return `
        <div class="student-card ${isSelected ? 'row-selected' : ''}" data-student-id="${student.id}">
          <div class="card-header-row">
            <div class="card-student-info">
              <div class="student-avatar ${student.avatarColor || 'theme-indigo'}">
                <span>${initials}</span>
                <span class="avatar-status-dot ${statusClass}"></span>
              </div>
              <div class="card-meta-details">
                <h4 class="card-name" data-action="view" data-id="${student.id}">${escapeHtml(student.fullName)}</h4>
                <span class="card-email">${escapeHtml(student.email)}</span>
              </div>
            </div>
            <input type="checkbox" class="custom-checkbox row-checkbox" data-id="${student.id}" ${isSelected ? 'checked' : ''} aria-label="Select card">
          </div>

          <div class="card-badges-row">
            <span class="roll-chip">${escapeHtml(student.rollNo)}</span>
            <span class="status-pill ${statusClass}" data-action="cycle-status" data-id="${student.id}" title="Click to cycle status">
              <span class="status-dot"></span> ${escapeHtml(student.status)}
            </span>
            <span class="gpa-pill ${gpaClass}">
              <i data-lucide="award"></i> ${formatGpa(student.gpa)}
            </span>
          </div>

          <div class="card-stats-grid">
            <div class="card-stat-box">
              <span class="card-stat-label">Department</span>
              <span class="card-stat-val">${escapeHtml(student.department)}</span>
            </div>
            <div class="card-stat-box">
              <span class="card-stat-label">Enrollment</span>
              <span class="card-stat-val">Batch of ${escapeHtml(student.enrollmentYear || '2024')}</span>
            </div>
          </div>

          <div class="card-skills-section">
            <span class="card-stat-label">Skills &amp; Interests</span>
            <div class="skills-tags-row">
              ${skillsHtml}
            </div>
          </div>

          <div class="card-footer-actions">
            <button class="btn btn-secondary btn-sm" data-action="view" data-id="${student.id}">
              <i data-lucide="eye"></i> Profile
            </button>
            <div class="action-buttons-group">
              <button class="btn-table-action action-edit" data-action="edit" data-id="${student.id}" title="Edit Profile">
                <i data-lucide="edit-2"></i>
              </button>
              <button class="btn-table-action action-delete" data-action="delete" data-id="${student.id}" title="Delete Record">
                <i data-lucide="trash-2"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    lucide.createIcons({ root: DOM.gridViewContainer });
  }

  function renderPaginationButtons(totalPages) {
    let html = '';
    const current = state.pagination.currentPage;

    // Previous Button
    html += `
      <button class="btn-page" data-page="${current - 1}" ${current === 1 ? 'disabled' : ''} title="Previous Page">
        <i data-lucide="chevron-left"></i>
      </button>
    `;

    // Dynamic page numbers
    for (let p = 1; p <= totalPages; p++) {
      if (p === 1 || p === totalPages || (p >= current - 1 && p <= current + 1)) {
        html += `
          <button class="btn-page ${p === current ? 'active' : ''}" data-page="${p}">
            ${p}
          </button>
        `;
      } else if (p === current - 2 || p === current + 2) {
        html += `<span class="page-ellipsis">&hellip;</span>`;
      }
    }

    // Next Button
    html += `
      <button class="btn-page" data-page="${current + 1}" ${current === totalPages ? 'disabled' : ''} title="Next Page">
        <i data-lucide="chevron-right"></i>
      </button>
    `;

    DOM.paginationButtons.innerHTML = html;
    lucide.createIcons({ root: DOM.paginationButtons });
  }

  function renderAnalyticsShowcase() {
    // 1. Department Distribution
    const deptTotals = {};
    state.students.forEach(s => {
      deptTotals[s.department] = (deptTotals[s.department] || 0) + 1;
    });

    const totalStudents = state.students.length || 1;
    const colors = ['#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#8b5cf6', '#f43f5e', '#ec4899'];
    let colorIdx = 0;

    const deptEntries = Object.entries(deptTotals).sort((a, b) => b[1] - a[1]);

    if (deptEntries.length === 0) {
      DOM.deptDistributionList.innerHTML = '<p class="text-dim" style="font-size:0.85rem">No department data available.</p>';
    } else {
      DOM.deptDistributionList.innerHTML = deptEntries.map(([dept, count]) => {
        const pct = Math.round((count / totalStudents) * 100);
        const col = colors[colorIdx++ % colors.length];
        return `
          <div class="dist-bar-item">
            <div class="dist-bar-header">
              <span class="dist-dept-name">${escapeHtml(dept)}</span>
              <span class="dist-dept-count">${count} students (${pct}%)</span>
            </div>
            <div class="dist-track">
              <div class="dist-fill" style="width: ${pct}%; background: ${col};"></div>
            </div>
          </div>
        `;
      }).join('');
    }

    // 2. GPA Tiers Breakdown
    let honors = 0, firstClass = 0, secondClass = 0, needsHelp = 0;
    state.students.forEach(s => {
      const g = s.gpa;
      if (g >= 3.7) honors++;
      else if (g >= 3.0) firstClass++;
      else if (g >= 2.0) secondClass++;
      else needsHelp++;
    });

    DOM.gpaTiersList.innerHTML = `
      <div class="gpa-tier-card">
        <div class="tier-info">
          <span class="tier-title" style="color: var(--emerald);">Dean's Honors</span>
          <span class="tier-subtitle">GPA 3.70 &ndash; 4.00</span>
        </div>
        <span class="tier-count-badge" style="color: var(--emerald);">${honors}</span>
      </div>
      <div class="gpa-tier-card">
        <div class="tier-info">
          <span class="tier-title" style="color: var(--cyan);">First Class</span>
          <span class="tier-subtitle">GPA 3.00 &ndash; 3.69</span>
        </div>
        <span class="tier-count-badge" style="color: var(--cyan);">${firstClass}</span>
      </div>
      <div class="gpa-tier-card">
        <div class="tier-info">
          <span class="tier-title" style="color: var(--amber);">Second Class</span>
          <span class="tier-subtitle">GPA 2.00 &ndash; 2.99</span>
        </div>
        <span class="tier-count-badge" style="color: var(--amber);">${secondClass}</span>
      </div>
      <div class="gpa-tier-card">
        <div class="tier-info">
          <span class="tier-title" style="color: var(--rose);">Academic Support</span>
          <span class="tier-subtitle">GPA &lt; 2.00</span>
        </div>
        <span class="tier-count-badge" style="color: var(--rose);">${needsHelp}</span>
      </div>
    `;
  }

  function renderTrashBadge() {
    const trashCount = state.trash.length;
    DOM.trashCountBadge.textContent = trashCount;
    DOM.trashCountBadge.style.display = trashCount > 0 ? 'inline-flex' : 'none';
  }

  function renderActiveFiltersBar() {
    const hasSearch = Boolean(state.filters.search);
    const hasDept = state.filters.department !== 'all';
    const hasStatus = state.filters.status !== 'all';
    const hasGpa = state.filters.gpa !== 'all';

    const anyActive = hasSearch || hasDept || hasStatus || hasGpa;

    if (!anyActive) {
      DOM.activeFiltersBar.style.display = 'none';
      return;
    }

    DOM.activeFiltersBar.style.display = 'flex';
    let tagsHtml = '';

    if (hasSearch) {
      tagsHtml += `
        <span class="filter-tag">
          <span>Search: "${escapeHtml(state.filters.search)}"</span>
          <button data-clear-filter="search" title="Remove search"><i data-lucide="x"></i></button>
        </span>
      `;
    }

    if (hasDept) {
      tagsHtml += `
        <span class="filter-tag">
          <span>Dept: ${escapeHtml(state.filters.department)}</span>
          <button data-clear-filter="department" title="Remove department filter"><i data-lucide="x"></i></button>
        </span>
      `;
    }

    if (hasStatus) {
      tagsHtml += `
        <span class="filter-tag">
          <span>Status: ${escapeHtml(state.filters.status)}</span>
          <button data-clear-filter="status" title="Remove status filter"><i data-lucide="x"></i></button>
        </span>
      `;
    }

    if (hasGpa) {
      tagsHtml += `
        <span class="filter-tag">
          <span>GPA: ${escapeHtml(DOM.gpaFilter.options[DOM.gpaFilter.selectedIndex].text)}</span>
          <button data-clear-filter="gpa" title="Remove GPA filter"><i data-lucide="x"></i></button>
        </span>
      `;
    }

    DOM.activeFilterTags.innerHTML = tagsHtml;
    lucide.createIcons({ root: DOM.activeFilterTags });
  }

  function renderBulkBar() {
    const count = state.selectedIds.size;
    if (count > 0) {
      DOM.bulkActionBar.style.display = 'flex';
      DOM.selectedCount.textContent = count;
      lucide.createIcons({ root: DOM.bulkActionBar });
    } else {
      DOM.bulkActionBar.style.display = 'none';
    }
  }

  // --- Modal Controllers ---

  function openModal(modalEl) {
    closeActiveModal();
    modalEl.style.display = 'flex';
    state.activeModal = modalEl;
    document.body.style.overflow = 'hidden';
    lucide.createIcons({ root: modalEl });
  }

  function closeActiveModal() {
    if (state.activeModal) {
      state.activeModal.style.display = 'none';
      state.activeModal = null;
      document.body.style.overflow = '';
    }
  }

  function openCreateStudentModal() {
    state.editingStudentId = null;
    DOM.studentForm.reset();
    DOM.studentId.value = '';
    DOM.modalTitle.textContent = 'Add New Student';
    DOM.modalSubtitle.textContent = 'Fill in student details to add to persistent database.';
    DOM.saveBtnText.textContent = 'Save Record';
    DOM.gpaPreviewBadge.textContent = '8.75';

    // Set default auto roll no proposal
    const nextNum = state.students.length + 1;
    document.getElementById('rollNo').value = `CS-2024-${String(nextNum).padStart(3, '0')}`;
    document.getElementById('enrollmentYear').value = '2024';

    // Clear validation errors
    DOM.studentForm.querySelectorAll('.form-error').forEach(el => el.textContent = '');
    DOM.studentForm.querySelectorAll('.form-input, .form-select').forEach(el => el.classList.remove('input-error'));

    openModal(DOM.studentModal);
    document.getElementById('fullName').focus();
  }

  function openEditStudentModal(id) {
    const student = state.students.find(s => s.id === id);
    if (!student) return;

    state.editingStudentId = id;
    DOM.studentForm.reset();
    DOM.studentId.value = student.id;
    DOM.modalTitle.textContent = 'Edit Student Profile';
    DOM.modalSubtitle.textContent = `Modifying record for ${student.fullName}`;
    DOM.saveBtnText.textContent = 'Update Record';

    document.getElementById('fullName').value = student.fullName;
    document.getElementById('email').value = student.email;
    document.getElementById('phone').value = student.phone || '';
    document.getElementById('rollNo').value = student.rollNo;
    document.getElementById('department').value = student.department;
    document.getElementById('gpa').value = student.gpa;
    document.getElementById('enrollmentYear').value = student.enrollmentYear || '2024';
    document.getElementById('status').value = student.status;
    document.getElementById('skills').value = student.skills ? student.skills.join(', ') : '';
    document.getElementById('notes').value = student.notes || '';
    DOM.gpaPreviewBadge.textContent = formatGpa(student.gpa);

    // Color Swatch
    const swatchRadio = DOM.studentForm.querySelector(`input[name="avatarColor"][value="${student.avatarColor || 'theme-indigo'}"]`);
    if (swatchRadio) swatchRadio.checked = true;

    // Clear validation errors
    DOM.studentForm.querySelectorAll('.form-error').forEach(el => el.textContent = '');
    DOM.studentForm.querySelectorAll('.form-input, .form-select').forEach(el => el.classList.remove('input-error'));

    openModal(DOM.studentModal);
  }

  function openDetailModal(id) {
    const student = state.students.find(s => s.id === id);
    if (!student) return;

    state.viewingStudentId = id;
    const initials = getInitials(student.fullName);
    const gpaClass = getGpaClass(student.gpa);
    const statusClass = getStatusClass(student.status);

    const skillsHtml = student.skills && student.skills.length > 0
      ? student.skills.map(s => `<span class="skill-tag">${escapeHtml(s)}</span>`).join('')
      : '<span class="skill-tag-more">No specializations specified</span>';

    DOM.detailContentContainer.innerHTML = `
      <div class="detail-profile-hero">
        <div class="detail-avatar-lg ${student.avatarColor || 'theme-indigo'}">
          <span>${initials}</span>
        </div>
        <div class="detail-hero-info">
          <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
            <h2 class="detail-hero-name">${escapeHtml(student.fullName)}</h2>
            <span class="status-pill ${statusClass}">
              <span class="status-dot"></span> ${escapeHtml(student.status)}
            </span>
          </div>
          <p style="color:var(--text-muted); font-size:0.9rem;">
            ${escapeHtml(student.department)} &bull; Class of ${escapeHtml(student.enrollmentYear || '2024')}
          </p>
        </div>
      </div>

      <div class="detail-info-grid">
        <div class="detail-info-card">
          <label><i data-lucide="hash"></i> Roll / Student ID</label>
          <span class="roll-chip" style="width:fit-content">${escapeHtml(student.rollNo)}</span>
        </div>
        <div class="detail-info-card">
          <label><i data-lucide="award"></i> Cumulative GPA</label>
          <span class="gpa-pill ${gpaClass}" style="width:fit-content">${formatGpa(student.gpa)} / 4.00</span>
        </div>
        <div class="detail-info-card">
          <label><i data-lucide="mail"></i> Email Address</label>
          <span>${escapeHtml(student.email)}</span>
        </div>
        <div class="detail-info-card">
          <label><i data-lucide="phone"></i> Contact Phone</label>
          <span>${escapeHtml(student.phone || 'Not Provided')}</span>
        </div>
        <div class="detail-info-card col-span-2">
          <label><i data-lucide="tag"></i> Key Skills &amp; Domain Expertise</label>
          <div class="skills-tags-row" style="margin-top: 0.3rem;">
            ${skillsHtml}
          </div>
        </div>
        <div class="detail-info-card col-span-2">
          <label><i data-lucide="file-text"></i> Academic Bio &amp; Notes</label>
          <p style="font-size:0.86rem; color:var(--text-main); margin-top:0.25rem;">
            ${escapeHtml(student.notes || 'No additional notes provided.')}
          </p>
        </div>
      </div>

      <div class="detail-timeline-section">
        <h4 class="timeline-title">Audit Metadata &amp; Record History</h4>
        <div class="timeline-list">
          <div class="timeline-item">
            <strong>Created:</strong> ${formatDateTime(student.createdAt)} (Internal ID: <code>${student.id}</code>)
          </div>
          <div class="timeline-item">
            <strong>Last Updated:</strong> ${formatDateTime(student.updatedAt)}
          </div>
        </div>
      </div>
    `;

    openModal(DOM.detailModal);
  }

  function openTrashModal() {
    renderTrashModal();
    openModal(DOM.trashModal);
  }

  function renderTrashModal() {
    const trashCount = state.trash.length;
    DOM.trashStatusText.textContent = `${trashCount} ${trashCount === 1 ? 'record' : 'records'} in recycle bin`;

    DOM.restoreAllTrashBtn.disabled = trashCount === 0;
    DOM.emptyTrashBtn.disabled = trashCount === 0;

    if (trashCount === 0) {
      DOM.trashListContainer.innerHTML = `
        <div class="empty-state-box" style="padding: 2rem 1rem; border: none;">
          <i data-lucide="check-circle" style="width:36px; height:36px; color:var(--emerald);"></i>
          <p style="font-size:0.9rem; color:var(--text-muted);">Recycle bin is completely clean.</p>
        </div>
      `;
    } else {
      DOM.trashListContainer.innerHTML = state.trash.map(student => {
        const initials = getInitials(student.fullName);
        return `
          <div class="trash-item-card" data-id="${student.id}">
            <div class="trash-item-info">
              <div class="student-avatar ${student.avatarColor || 'theme-indigo'}" style="width:34px; height:34px; font-size:0.8rem;">
                <span>${initials}</span>
              </div>
              <div>
                <h5 style="font-size:0.9rem; font-weight:700;">${escapeHtml(student.fullName)}</h5>
                <p style="font-size:0.75rem; color:var(--text-muted);">${escapeHtml(student.department)} &bull; Roll: ${escapeHtml(student.rollNo)}</p>
                <span style="font-size:0.7rem; color:var(--rose);">Deleted on ${formatDateTime(student.deletedAt)}</span>
              </div>
            </div>
            <div class="trash-item-actions">
              <button class="btn btn-secondary btn-sm" data-action="restore-trash" data-id="${student.id}" title="Restore Student">
                <i data-lucide="rotate-ccw"></i> Restore
              </button>
              <button class="btn btn-danger btn-sm" data-action="purge-trash" data-id="${student.id}" title="Permanently Delete">
                <i data-lucide="trash-2"></i> Purge
              </button>
            </div>
          </div>
        `;
      }).join('');
    }

    lucide.createIcons({ root: DOM.trashListContainer });
  }

  function openConfirmDeleteModal(id) {
    const student = state.students.find(s => s.id === id);
    if (!student) return;

    state.deletingStudentId = id;
    DOM.confirmDeleteMessage.innerHTML = `Are you sure you want to delete <strong>${escapeHtml(student.fullName)}</strong> (${escapeHtml(student.rollNo)})?`;
    openModal(DOM.confirmDeleteModal);
  }

  // --- Export & Import ---

  function exportToCSV() {
    if (state.students.length === 0) {
      showToast('Export Error', 'No student records to export.', 'warning');
      return;
    }

    const headers = ['ID', 'Full Name', 'Roll No', 'Email', 'Phone', 'Department', 'GPA', 'Enrollment Year', 'Status', 'Skills', 'Notes', 'Created At'];
    const rows = state.students.map(s => [
      s.id,
      `"${s.fullName.replace(/"/g, '""')}"`,
      `"${s.rollNo.replace(/"/g, '""')}"`,
      `"${s.email.replace(/"/g, '""')}"`,
      `"${(s.phone || '').replace(/"/g, '""')}"`,
      `"${s.department.replace(/"/g, '""')}"`,
      s.gpa,
      s.enrollmentYear || '2024',
      s.status,
      `"${(s.skills || []).join('; ').replace(/"/g, '""')}"`,
      `"${(s.notes || '').replace(/"/g, '""')}"`,
      s.createdAt
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `edutrack_students_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('Export Complete', 'Exported student database to CSV.', 'success');
  }

  function exportToJSON() {
    if (state.students.length === 0) {
      showToast('Export Error', 'No student records to export.', 'warning');
      return;
    }

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(state.students, null, 2));
    const link = document.createElement('a');
    link.setAttribute('href', dataStr);
    link.setAttribute('download', `edutrack_students_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('Export Complete', 'JSON backup file downloaded.', 'success');
  }

  function handleImportFile(file) {
    if (!file || !file.name.endsWith('.json')) {
      showToast('Invalid File', 'Please select a valid .json file.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
      try {
        const parsed = JSON.parse(e.target.result);
        if (!Array.isArray(parsed)) {
          throw new Error('Expected an array of student objects.');
        }

        // Validate basic fields
        const validRecords = parsed.filter(item => item && item.fullName && item.rollNo && item.department);

        if (validRecords.length === 0) {
          showToast('Import Error', 'No valid student records found in file.', 'error');
          return;
        }

        state.pendingImportData = validRecords;
        DOM.importFileName.textContent = file.name;
        DOM.importRecordCount.textContent = `${validRecords.length} valid student records found`;
        DOM.fileDropZone.style.display = 'none';
        DOM.importFilePreview.style.display = 'flex';
        DOM.confirmImportBtn.disabled = false;
        lucide.createIcons({ root: DOM.importFilePreview });
      } catch (err) {
        showToast('File Parse Error', 'Could not parse JSON: ' + err.message, 'error');
      }
    };
    reader.readAsText(file);
  }

  function executeImport() {
    if (!state.pendingImportData || state.pendingImportData.length === 0) return;

    const mode = DOM.importModal.querySelector('input[name="importMode"]:checked').value;
    const now = new Date().toISOString();

    const normalizedRecords = state.pendingImportData.map(item => ({
      id: item.id || generateId('std_'),
      fullName: item.fullName,
      email: item.email || `${item.fullName.toLowerCase().replace(/\s+/g, '.')}@university.edu`,
      phone: item.phone || '',
      rollNo: item.rollNo,
      department: item.department,
      gpa: typeof item.gpa === 'number' ? item.gpa : parseFloat(item.gpa) || 3.0,
      enrollmentYear: item.enrollmentYear || '2024',
      status: item.status || 'Active',
      avatarColor: item.avatarColor || 'theme-indigo',
      skills: Array.isArray(item.skills) ? item.skills : [],
      notes: item.notes || '',
      createdAt: item.createdAt || now,
      updatedAt: now
    }));

    if (mode === 'overwrite') {
      state.students = normalizedRecords;
    } else {
      // Append while resolving roll number collisions
      const existingRolls = new Set(state.students.map(s => s.rollNo.toUpperCase()));
      normalizedRecords.forEach(rec => {
        if (existingRolls.has(rec.rollNo.toUpperCase())) {
          rec.rollNo = `${rec.rollNo}-IMP`;
        }
        state.students.unshift(rec);
      });
    }

    Storage.save();
    renderApp();
    closeActiveModal();
    showToast('Import Successful', `Imported ${normalizedRecords.length} records (${mode} mode).`, 'success');
  }

  // --- Event Listeners Setup ---
  function setupEventListeners() {
    // Theme Toggle
    DOM.themeToggleBtn.addEventListener('click', () => {
      const currentTheme = DOM.html.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      Storage.saveTheme(newTheme);
      showToast('Theme Updated', `Switched to ${newTheme} mode.`, 'info', 2000);
    });

    // Primary Add Button
    DOM.addNewStudentBtn.addEventListener('click', openCreateStudentModal);
    DOM.emptyAddBtn.addEventListener('click', openCreateStudentModal);

    // Recycle Bin Button
    DOM.trashBtn.addEventListener('click', openTrashModal);

    // Data Tools Dropdown
    DOM.dataMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      DOM.dataMenuDropdown.classList.toggle('show');
    });

    document.addEventListener('click', (e) => {
      if (!DOM.dataMenuBtn.contains(e.target) && !DOM.dataMenuDropdown.contains(e.target)) {
        DOM.dataMenuDropdown.classList.remove('show');
      }
    });

    DOM.exportCsvBtn.addEventListener('click', () => {
      DOM.dataMenuDropdown.classList.remove('show');
      exportToCSV();
    });

    DOM.exportJsonBtn.addEventListener('click', () => {
      DOM.dataMenuDropdown.classList.remove('show');
      exportToJSON();
    });

    DOM.importJsonBtn.addEventListener('click', () => {
      DOM.dataMenuDropdown.classList.remove('show');
      state.pendingImportData = null;
      DOM.fileDropZone.style.display = 'flex';
      DOM.importFilePreview.style.display = 'none';
      DOM.confirmImportBtn.disabled = true;
      DOM.jsonFileInput.value = '';
      openModal(DOM.importModal);
    });

    DOM.resetDemoBtn.addEventListener('click', () => {
      DOM.dataMenuDropdown.classList.remove('show');
      if (confirm('Reset entire database to default demo students? This will overwrite local changes.')) {
        Storage.resetToDemo();
      }
    });

    // Search Input
    DOM.searchInput.addEventListener('input', (e) => {
      state.filters.search = e.target.value;
      state.pagination.currentPage = 1;
      DOM.searchClearBtn.style.display = e.target.value ? 'flex' : 'none';
      renderApp();
    });

    DOM.searchClearBtn.addEventListener('click', () => {
      DOM.searchInput.value = '';
      state.filters.search = '';
      DOM.searchClearBtn.style.display = 'none';
      renderApp();
      DOM.searchInput.focus();
    });

    // Filter Dropdowns
    DOM.deptFilter.addEventListener('change', (e) => {
      state.filters.department = e.target.value;
      state.pagination.currentPage = 1;
      renderApp();
    });

    DOM.statusFilter.addEventListener('change', (e) => {
      state.filters.status = e.target.value;
      state.pagination.currentPage = 1;
      renderApp();
    });

    DOM.gpaFilter.addEventListener('change', (e) => {
      state.filters.gpa = e.target.value;
      state.pagination.currentPage = 1;
      renderApp();
    });

    DOM.sortBy.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderApp();
    });

    // View Mode Toggle
    DOM.viewTableBtn.addEventListener('click', () => {
      Storage.saveViewMode('table');
      renderApp();
    });

    DOM.viewGridBtn.addEventListener('click', () => {
      Storage.saveViewMode('grid');
      renderApp();
    });

    DOM.printReportBtn.addEventListener('click', () => {
      window.print();
    });

    // Reset Filters
    DOM.emptyResetBtn.addEventListener('click', resetAllFilters);
    DOM.clearAllFiltersBtn.addEventListener('click', resetAllFilters);

    DOM.activeFilterTags.addEventListener('click', (e) => {
      const clearBtn = e.target.closest('[data-clear-filter]');
      if (!clearBtn) return;
      const filterType = clearBtn.dataset.clearFilter;
      if (filterType === 'search') {
        DOM.searchInput.value = '';
        state.filters.search = '';
        DOM.searchClearBtn.style.display = 'none';
      } else if (filterType === 'department') {
        DOM.deptFilter.value = 'all';
        state.filters.department = 'all';
      } else if (filterType === 'status') {
        DOM.statusFilter.value = 'all';
        state.filters.status = 'all';
      } else if (filterType === 'gpa') {
        DOM.gpaFilter.value = 'all';
        state.filters.gpa = 'all';
      }
      renderApp();
    });

    function resetAllFilters() {
      DOM.searchInput.value = '';
      DOM.deptFilter.value = 'all';
      DOM.statusFilter.value = 'all';
      DOM.gpaFilter.value = 'all';
      state.filters.search = '';
      state.filters.department = 'all';
      state.filters.status = 'all';
      state.filters.gpa = 'all';
      DOM.searchClearBtn.style.display = 'none';
      state.pagination.currentPage = 1;
      renderApp();
    }

    // Page Size Selector
    DOM.pageSizeSelect.addEventListener('change', (e) => {
      state.pagination.pageSize = parseInt(e.target.value, 10);
      state.pagination.currentPage = 1;
      renderApp();
    });

    // Pagination Click
    DOM.paginationButtons.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn-page');
      if (!btn || btn.disabled) return;
      const page = parseInt(btn.dataset.page, 10);
      if (page && page !== state.pagination.currentPage) {
        state.pagination.currentPage = page;
        renderApp();
      }
    });

    // Select All Checkbox
    DOM.selectAllCheckbox.addEventListener('change', (e) => {
      const filtered = getFilteredAndSortedStudents();
      const startIndex = (state.pagination.currentPage - 1) * state.pagination.pageSize;
      const endIndex = Math.min(startIndex + state.pagination.pageSize, filtered.length);
      const onPage = filtered.slice(startIndex, endIndex);

      if (e.target.checked) {
        onPage.forEach(s => state.selectedIds.add(s.id));
      } else {
        onPage.forEach(s => state.selectedIds.delete(s.id));
      }
      renderApp();
    });

    // Single Row/Card Checkbox
    document.addEventListener('change', (e) => {
      if (e.target.classList.contains('row-checkbox')) {
        const id = e.target.dataset.id;
        if (e.target.checked) {
          state.selectedIds.add(id);
        } else {
          state.selectedIds.delete(id);
        }
        renderApp();
      }
    });

    // Bulk Actions
    DOM.deselectAllBtn.addEventListener('click', () => {
      state.selectedIds.clear();
      renderApp();
    });

    DOM.bulkDeleteBtn.addEventListener('click', () => {
      if (confirm(`Move ${state.selectedIds.size} selected students to Recycle Bin?`)) {
        bulkDeleteSelected();
      }
    });

    DOM.bulkStatusSelect.addEventListener('change', (e) => {
      const val = e.target.value;
      if (val) {
        bulkChangeStatus(val);
      }
    });

    // Table / Grid Delegation for View, Edit, Delete, Cycle Status
    document.addEventListener('click', (e) => {
      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;

      const action = actionEl.dataset.action;
      const id = actionEl.dataset.id;

      if (action === 'view') {
        openDetailModal(id);
      } else if (action === 'edit') {
        openEditStudentModal(id);
      } else if (action === 'delete') {
        openConfirmDeleteModal(id);
      } else if (action === 'cycle-status') {
        cycleStudentStatus(id);
      } else if (action === 'restore-trash') {
        restoreStudentFromTrash(id);
      } else if (action === 'purge-trash') {
        if (confirm('Permanently purge this student from storage? This cannot be undone.')) {
          permanentDeleteStudent(id);
          renderTrashModal();
        }
      }
    });

    // Form GPA Live Preview
    const gpaInputEl = document.getElementById('gpa');
    gpaInputEl.addEventListener('input', (e) => {
      DOM.gpaPreviewBadge.textContent = formatGpa(e.target.value);
    });

    // Student Form Submit (Create or Edit)
    DOM.studentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateStudentForm(DOM.studentForm)) return;

      const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        rollNo: document.getElementById('rollNo').value,
        department: document.getElementById('department').value,
        gpa: document.getElementById('gpa').value,
        enrollmentYear: document.getElementById('enrollmentYear').value,
        status: document.getElementById('status').value,
        avatarColor: DOM.studentForm.querySelector('input[name="avatarColor"]:checked')?.value || 'theme-indigo',
        skills: document.getElementById('skills').value,
        notes: document.getElementById('notes').value
      };

      if (state.editingStudentId) {
        const success = updateStudent(state.editingStudentId, formData);
        if (success) closeActiveModal();
      } else {
        const success = createStudent(formData);
        if (success) closeActiveModal();
      }
    });

    // Detail Modal Actions
    DOM.detailEditBtn.addEventListener('click', () => {
      if (state.viewingStudentId) {
        const id = state.viewingStudentId;
        closeActiveModal();
        openEditStudentModal(id);
      }
    });

    DOM.detailDeleteBtn.addEventListener('click', () => {
      if (state.viewingStudentId) {
        const id = state.viewingStudentId;
        closeActiveModal();
        openConfirmDeleteModal(id);
      }
    });

    DOM.detailPrintBtn.addEventListener('click', () => {
      window.print();
    });

    // Recycle Bin Actions
    DOM.restoreAllTrashBtn.addEventListener('click', () => {
      const count = state.trash.length;
      if (count === 0) return;
      state.trash.forEach(s => {
        delete s.deletedAt;
        s.updatedAt = new Date().toISOString();
        state.students.unshift(s);
      });
      state.trash = [];
      Storage.save();
      renderApp();
      renderTrashModal();
      showToast('All Restored', `Restored ${count} students from recycle bin.`, 'success');
    });

    DOM.emptyTrashBtn.addEventListener('click', () => {
      if (confirm('Permanently purge all records in recycle bin? This cannot be undone.')) {
        const count = state.trash.length;
        state.trash = [];
        Storage.save();
        renderApp();
        renderTrashModal();
        showToast('Trash Emptied', `Permanently purged ${count} records.`, 'error');
      }
    });

    // Execute Delete Confirmation
    DOM.executeDeleteBtn.addEventListener('click', () => {
      if (!state.deletingStudentId) return;
      const deleteType = DOM.confirmDeleteModal.querySelector('input[name="deleteType"]:checked').value;
      if (deleteType === 'soft') {
        softDeleteStudent(state.deletingStudentId);
      } else {
        permanentDeleteStudent(state.deletingStudentId);
      }
      closeActiveModal();
    });

    // Import File Drag & Drop
    DOM.browseFileBtn.addEventListener('click', () => {
      DOM.jsonFileInput.click();
    });

    DOM.jsonFileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleImportFile(e.target.files[0]);
      }
    });

    DOM.fileDropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      DOM.fileDropZone.classList.add('dragover');
    });

    DOM.fileDropZone.addEventListener('dragleave', () => {
      DOM.fileDropZone.classList.remove('dragover');
    });

    DOM.fileDropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      DOM.fileDropZone.classList.remove('dragover');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleImportFile(e.dataTransfer.files[0]);
      }
    });

    DOM.clearImportFileBtn.addEventListener('click', () => {
      state.pendingImportData = null;
      DOM.fileDropZone.style.display = 'flex';
      DOM.importFilePreview.style.display = 'none';
      DOM.confirmImportBtn.disabled = true;
      DOM.jsonFileInput.value = '';
    });

    DOM.confirmImportBtn.addEventListener('click', executeImport);

    // Modal Close Triggers
    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', closeActiveModal);
    });

    // Close on overlay backdrop click
    document.querySelectorAll('.modal-overlay').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          closeActiveModal();
        }
      });
    });

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      // Ignore if user is currently typing in an input/textarea
      const isInputActive = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName);

      if (e.key === 'Escape') {
        closeActiveModal();
        DOM.dataMenuDropdown.classList.remove('show');
      }

      if (!isInputActive) {
        if (e.key === 'n' || e.key === 'N') {
          e.preventDefault();
          openCreateStudentModal();
        } else if (e.key === '/') {
          e.preventDefault();
          DOM.searchInput.focus();
        }
      }
    });
  }

  // --- Initializer ---
  function init() {
    cacheDOM();
    Storage.load();
    setupEventListeners();
    renderApp();
    lucide.createIcons();
    console.log('%c EduTrack Pro CRUD Initialized Successfully! ', 'background: #6366f1; color: #fff; font-weight: bold; padding: 4px 8px; border-radius: 4px;');
  }

  // Run on DOM Ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
