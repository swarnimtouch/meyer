$(document).ready(function () {
  // Clinical Questions Reference
  const caseQuestions = {
    q1: "Q1. A 34-year-old pregnant woman in her 2nd trimester presents with persistent fatigue, pallor, and Hb of 9.4 g/dL. How would you structure her iron and micronutrient supplementation protocol?",
    q2: "Q2. A 52-year-old male with Type 2 Diabetes on long-term Metformin reports tingling and numbness in both feet. What nutritional deficiencies would you evaluate and recommend?",
    q3: "Q3. A 46-year-old perimenopausal woman complains of generalized bone ache, muscle cramps, and low sunlight exposure. Outline your diagnostic and bone-health management approach."
  };

  // Doctors & Case Responses Dataset
  const defaultSubmissions = [
    {
      id: 1,
      doctor_name: "Dr. Rajeshwar Patel",
      degree: "MD (Medicine)",
      mobile_number: "9825041289",
      doctor_email: "dr.rajeshwar@sterlingcare.in",
      state: "Gujarat",
      city: "Ahmedabad",
      submitted_at: "30 Nov 2026, 11:15 AM",
      answers: {
        q1: "Initiate elemental iron 100 mg once daily along with L-methylfolate (1 mg), Vitamin B12, and Vitamin C to enhance non-heme iron absorption. Re-evaluate hemoglobin and serum ferritin levels after 4 weeks.",
        q2: "Screen serum Vitamin B12, methylmalonic acid, and Vitamin D3 levels. Start high-bioavailability Methylcobalamin (1500 mcg/day) combined with Alpha Lipoic Acid and Benfotiamine for neuropathic symptom relief.",
        q3: "Order serum 25(OH) Vitamin D, ionized calcium, and PTH profile. Prescribe Cholecalciferol 60,000 IU weekly for 8 weeks followed by monthly maintenance, alongside elemental calcium citrate malate and weight-bearing exercises."
      }
    },
    {
      id: 2,
      doctor_name: "Dr. Sneha Deshmukh",
      degree: "MS (OBGYN)",
      mobile_number: "9820193476",
      doctor_email: "sneha.deshmukh@lifelinehospital.org",
      state: "Maharashtra",
      city: "Pune",
      submitted_at: "30 Nov 2026, 12:40 PM",
      answers: {
        q1: "Recommend ferrous ascorbate equivalent to 100 mg elemental iron taken 1 hour before meals, paired with folic acid and zinc. Counsel on avoiding tea/coffee or calcium supplements within 2 hours of iron intake.",
        q2: "Long-term Metformin impairs ileal B12 absorption. Evaluate CBC, serum B12, and homocysteine; initiate oral/parenteral Methylcobalamin with B-complex cofactors and monitor glycemic control.",
        q3: "Assess bone mineral density (DEXA) if indicated, plus serum Vitamin D3 and magnesium. Supplement Vitamin D3, calcium, and magnesium glycinate to alleviate neuromuscular cramps and prevent osteopenia."
      }
    },
    {
      id: 3,
      doctor_name: "Dr. Arvind Kulkarni",
      degree: "MBBS, DNB (Internal Medicine)",
      mobile_number: "9845077312",
      doctor_email: "arvind.kulkarni@medipoint.co.in",
      state: "Karnataka",
      city: "Bengaluru",
      submitted_at: "30 Nov 2026, 02:05 PM",
      answers: {
        q1: "Check baseline ferritin and peripheral smear to confirm iron deficiency anemia. Start slow-release carbonyl iron or ferrous bisglycinate for better GI tolerance along with active folate and B12.",
        q2: "Evaluate Vitamin B12, Vitamin D, and magnesium levels alongside nerve conduction if progressive. Supplement Methylcobalamin 1500 mcg, Pyridoxal-5-Phosphate, and L-methylfolate daily.",
        q3: "Check 25(OH)D, serum calcium, phosphorus, and ALP. Correct Vitamin D deficiency with weekly cholecalciferol loading, add calcium + Vitamin K2-7 for optimal bone mineralization, and advise safe morning sun exposure."
      }
    },
    {
      id: 4,
      doctor_name: "Dr. Kavita Sharma",
      degree: "MD (Obstetrics & Gynaecology)",
      mobile_number: "9811065421",
      doctor_email: "dr.kavita@capitalwomensclinic.in",
      state: "Delhi",
      city: "New Delhi",
      submitted_at: "30 Nov 2026, 03:30 PM",
      answers: {
        q1: "Prescribe therapeutic oral iron (100–120 mg elemental iron/day) with L-methylfolate and Vitamin B12. Ensure deworming if clinically suspected and monitor reticulocyte response at 2 weeks.",
        q2: "Suspect Metformin-induced Vitamin B12 deficiency neuropathy. Test serum B12 and HbA1c; prescribe neurotropic B-vitamins (B1, B6, B12) with alpha-lipoic acid and advise daily foot care.",
        q3: "Evaluate Vitamin D3, serum calcium, and thyroid profile. Start Vitamin D3 60,000 IU/week for 8 weeks, daily calcium + magnesium + zinc supplementation, and dietary protein optimization."
      }
    },
    {
      id: 5,
      doctor_name: "Dr. Manish Trivedi",
      degree: "MBBS, MD",
      mobile_number: "9824155908",
      doctor_email: "drmanish.trivedi@careplusclinic.in",
      state: "Gujarat",
      city: "Surat",
      submitted_at: "30 Nov 2026, 04:50 PM",
      answers: {
        q1: "Start chelated iron bisglycinate with folic acid, Vitamin B12, and Vitamin C to minimize gastritis and improve compliance. Track Hb every 4 weeks until target >11 g/dL is achieved.",
        q2: "Order serum Vitamin B12, folate, and renal function tests. Administer high-dose Methylcobalamin with Benfotiamine and advise annual B12 monitoring for patients on Metformin.",
        q3: "Screen serum 25(OH) Vitamin D and calcium levels. Initiate weekly cholecalciferol supplementation, daily calcium citrate with Vitamin K2-7, and gentle resistance training."
      }
    }
  ];

  const storedSubmissions = JSON.parse(localStorage.getItem("meyerCaseSubmissions") || "[]");
  const allSubmissions = [...storedSubmissions, ...defaultSubmissions];

  // Update KPI Count Boxes
  function updateSummaryCounts(data) {
    const uniqueDoctors = new Set(data.map((d) => d.doctor_email.toLowerCase())).size;
    const uniqueStates = new Set(data.map((d) => d.state)).size;

    $("#totalDoctorsCount").text(uniqueDoctors);
    $("#totalSubmissionsCount").text(data.length);
    $("#totalStatesCount").text(uniqueStates);
    $("#userListBadgeCount").text(data.length);
  }

  updateSummaryCounts(allSubmissions);

  // ==========================================
  // TAB 1: Initialize Registered Users DataTable
  // ==========================================
  const userTable = $("#userListTable").DataTable({
    data: allSubmissions,
    responsive: true,
    pageLength: 5,
    lengthMenu: [5, 10, 25, 50],
    order: [[0, "asc"]],
    language: {
      search: "_INPUT_",
      searchPlaceholder: "Search name, degree, city...",
      lengthMenu: "Show _MENU_ entries",
      info: "Showing _START_ to _END_ of _TOTAL_ users"
    },
    columns: [
      {
        data: null,
        render: function (data, type, row, meta) {
          return meta.row + 1;
        }
      },
      {
        data: "doctor_name",
        render: function (data) {
          return `<span class="doc-name-cell">${escapeHtml(data)}</span>`;
        }
      },
      {
        data: "degree",
        render: function (data) {
          return `<span class="degree-pill">${escapeHtml(data)}</span>`;
        }
      },
      {
        data: "mobile_number",
        render: function (data) {
          return `+91 ${escapeHtml(data)}`;
        }
      },
      {
        data: "doctor_email",
        render: function (data) {
          return escapeHtml(data);
        }
      },
      {
        data: null,
        render: function (data, type, row) {
          return `${escapeHtml(row.city)}, <strong>${escapeHtml(row.state)}</strong>`;
        }
      },
      {
        data: "submitted_at",
        render: function (data) {
          return `<span class="date-cell">${escapeHtml(data)}</span>`;
        }
      }
    ]
  });

  // ==========================================
  // TAB 2: Initialize Case Responses DataTable
  // ==========================================
  const table = $("#doctorResponsesTable").DataTable({
    data: allSubmissions,
    responsive: true,
    pageLength: 5,
    lengthMenu: [5, 10, 25, 50],
    order: [[0, "asc"]],
    language: {
      search: "_INPUT_",
      searchPlaceholder: "Search doctor, city, degree...",
      lengthMenu: "Show _MENU_ entries",
      info: "Showing _START_ to _END_ of _TOTAL_ doctors"
    },
    columns: [
      {
        data: null,
        render: function (data, type, row, meta) {
          return meta.row + 1;
        }
      },
      {
        data: "doctor_name",
        render: function (data) {
          return `<span class="doc-name-cell">${escapeHtml(data)}</span>`;
        }
      },
      {
        data: "degree",
        render: function (data) {
          return `<span class="degree-pill">${escapeHtml(data)}</span>`;
        }
      },
      {
        data: "mobile_number",
        render: function (data) {
          return `+91 ${escapeHtml(data)}`;
        }
      },
      {
        data: "doctor_email",
        render: function (data) {
          return escapeHtml(data);
        }
      },
      {
        data: null,
        render: function (data, type, row) {
          return `${escapeHtml(row.city)}, <strong>${escapeHtml(row.state)}</strong>`;
        }
      },
      {
        data: "submitted_at",
        render: function (data) {
          return `<span class="date-cell">${escapeHtml(data)}</span>`;
        }
      },
      {
        data: null,
        orderable: false,
        searchable: false,
        render: function (data, type, row, meta) {
          return `
            <button type="button" class="btn-view-qa" data-index="${meta.row}">
              <i class="fa-solid fa-eye"></i>
              <span>View Answers</span>
            </button>
          `;
        }
      }
    ]
  });

  // ==========================================
  // Sidebar Tab Switching (User List vs Case Responses)
  // ==========================================
  $(".sidebar-nav .nav-item").on("click", function () {
    const targetTab = $(this).data("tab");

    $(".sidebar-nav .nav-item").removeClass("active");
    $(this).addClass("active");

    $(".tab-pane").hide();
    $(`#${targetTab}`).fadeIn(150);

    if (targetTab === "userListTab") {
      $("#topbarTitle").text("Registered Doctors List");
      $("#topbarSubtitle").text("Overview of all doctors registered on the portal");
      $("#exportExcelBtn").hide();
      userTable.columns.adjust().responsive.recalc();
    } else {
      $("#topbarTitle").text("Clinical Case Submissions");
      $("#topbarSubtitle").text("Monitor doctor-wise case study answers and export reports");
      $("#exportExcelBtn").css("display", "inline-flex");
      table.columns.adjust().responsive.recalc();
    }

    // Close mobile sidebar drawer after selecting tab
    if ($(window).width() <= 900) {
      $("#adminSidebar").removeClass("open");
      $("#sidebarBackdrop").fadeOut(150);
    }
  });

  // Open Formatted Q&A Modal on "View Answers" Click
  $("#doctorResponsesTable tbody").on("click", ".btn-view-qa", function () {
    const rowIndex = $(this).data("index");
    const record = table.row(rowIndex).data();
    if (!record) return;

    $("#modalDocName").text(`${record.doctor_name} (${record.degree})`);
    $("#modalDocSub").html(
      `<i class="fa-solid fa-location-dot"></i> ${escapeHtml(record.city)}, ${escapeHtml(record.state)} &nbsp;|&nbsp; <i class="fa-solid fa-phone"></i> +91 ${escapeHtml(record.mobile_number)} &nbsp;|&nbsp; <i class="fa-solid fa-envelope"></i> ${escapeHtml(record.doctor_email)}`
    );

    const qaHtml = `
      <div class="qa-item">
        <div class="qa-q-badge">Question 1</div>
        <p class="qa-question">${escapeHtml(caseQuestions.q1)}</p>
        <div class="qa-answer-box">
          <span class="qa-ans-label"><i class="fa-solid fa-user-doctor"></i> Doctor's Response:</span>
          <p>${escapeHtml(record.answers.q1)}</p>
        </div>
      </div>

      <div class="qa-item">
        <div class="qa-q-badge">Question 2</div>
        <p class="qa-question">${escapeHtml(caseQuestions.q2)}</p>
        <div class="qa-answer-box">
          <span class="qa-ans-label"><i class="fa-solid fa-user-doctor"></i> Doctor's Response:</span>
          <p>${escapeHtml(record.answers.q2)}</p>
        </div>
      </div>

      <div class="qa-item">
        <div class="qa-q-badge">Question 3</div>
        <p class="qa-question">${escapeHtml(caseQuestions.q3)}</p>
        <div class="qa-answer-box">
          <span class="qa-ans-label"><i class="fa-solid fa-user-doctor"></i> Doctor's Response:</span>
          <p>${escapeHtml(record.answers.q3)}</p>
        </div>
      </div>
    `;

    $("#qaModalBody").html(qaHtml);
    $("#qaModal").css("display", "flex");
  });

  // Close Q&A Modal
  $("#closeQaModalBtn, #closeQaModalTop, #qaModal").on("click", function (e) {
    if (e.target === this || $(e.target).closest("#closeQaModalTop").length) {
      $("#qaModal").fadeOut(180);
    }
  });

  // Export Proper Excel (.xlsx)
  $("#exportExcelBtn").on("click", function () {
    const filteredData = table.rows({ search: "applied" }).data().toArray();

    const excelRows = filteredData.map((item, idx) => ({
      "Sr. No.": idx + 1,
      "Doctor Name": item.doctor_name,
      "Degree": item.degree,
      "Mobile Number": `+91 ${item.mobile_number}`,
      "Doctor Email ID": item.doctor_email,
      "State": item.state,
      "City": item.city,
      "Submitted Date & Time": item.submitted_at,
      "Question 1": caseQuestions.q1,
      "Answer 1": item.answers.q1,
      "Question 2": caseQuestions.q2,
      "Answer 2": item.answers.q2,
      "Question 3": caseQuestions.q3,
      "Answer 3": item.answers.q3
    }));

    const worksheet = XLSX.utils.json_to_sheet(excelRows);
    worksheet["!cols"] = [
      { wch: 8 },
      { wch: 24 },
      { wch: 20 },
      { wch: 16 },
      { wch: 30 },
      { wch: 15 },
      { wch: 15 },
      { wch: 22 },
      { wch: 45 },
      { wch: 55 },
      { wch: 45 },
      { wch: 55 },
      { wch: 45 },
      { wch: 55 }
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Doctor Case Responses");

    const todayStr = new Date().toISOString().slice(0, 10);
    XLSX.writeFile(workbook, `Meyer_Vitabiotics_Case_Responses_${todayStr}.xlsx`);
  });

  // Logout Button -> Clear Session & Redirect to admin-login.html
  $("#logoutBtn").on("click", function () {
    sessionStorage.removeItem("adminLoggedIn");
    sessionStorage.removeItem("adminEmail");
    window.location.href = "admin-login.html";
  });

  // Mobile Sidebar Drawer Toggle
  $("#sidebarToggle").on("click", function () {
    $("#adminSidebar").addClass("open");
    $("#sidebarBackdrop").fadeIn(150);
  });

  $("#sidebarBackdrop").on("click", function () {
    $("#adminSidebar").removeClass("open");
    $(this).fadeOut(150);
  });

  function escapeHtml(text) {
    if (text === null || text === undefined) return "";
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
});