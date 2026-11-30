$(document).ready(function () {
  // 3 Clinical Case Questions in Fixed Sequence (Q1 -> Q2 -> Q3)
  const questions = [
    {
      id: 1,
      question:
        "Q1. A 34-year-old pregnant woman in her 2nd trimester presents with persistent fatigue, pallor, and Hb of 9.4 g/dL. How would you structure her iron and micronutrient supplementation protocol?"
    },
    {
      id: 2,
      question:
        "Q2. A 52-year-old male with Type 2 Diabetes on long-term Metformin reports tingling and numbness in both feet. What nutritional deficiencies would you evaluate and recommend?"
    },
    {
      id: 3,
      question:
        "Q3. A 46-year-old perimenopausal woman complains of generalized bone ache, muscle cramps, and low sunlight exposure. Outline your diagnostic and bone-health management approach."
    }
  ];

  const totalQuestions = questions.length;
  let currentIndex = 0;

  // Store answers for each question index
  const savedAnswers = new Array(totalQuestions).fill("");

  const $form = $("#caseStudyForm");
  const $answerInput = $("#case_answer");
  const $questionCounter = $("#questionCounter");
  const $stepPercent = $("#stepPercent");
  const $progressFill = $("#progressFill");
  const $questionText = $("#questionText");
  const $prevBtn = $("#prevBtn");
  const $nextBtn = $("#nextBtn");
  const $submitBtn = $("#submitBtn");

  // Initialize jQuery Validation
  const validator = $form.validate({
    rules: {
      case_answer: {
        required: true,
        minlength: 10
      }
    },
    messages: {
      case_answer: {
        required: "Please enter your answer before proceeding",
        minlength: "Please write at least 10 characters"
      }
    },
    errorPlacement: function (error, element) {
      element.closest(".form-group").find(".error-slot").html(error);
    },
    highlight: function (element) {
      $(element).addClass("error").removeClass("valid");
    },
    unhighlight: function (element) {
      $(element).removeClass("error").addClass("valid");
    },
    submitHandler: function () {
      // Save final question answer
      savedAnswers[currentIndex] = $answerInput.val().trim();

      // Build payload object (ready for backend AJAX if needed)
      const submissionPayload = questions.map((item, idx) => ({
        questionNo: idx + 1,
        question: item.question,
        answer: savedAnswers[idx]
      }));
      console.log("Submitted Clinical Case Answers:", submissionPayload);

      $("#successModal").css("display", "flex");

      // Reset wizard back to Question 1
      savedAnswers.fill("");
      currentIndex = 0;
      renderQuestion(currentIndex);
      return false;
    }
  });

  // Render current question & button states
  function renderQuestion(index) {
    const stepNumber = index + 1;
    const progressPct = (stepNumber / totalQuestions) * 100;

    $questionCounter.text(`Question ${stepNumber} of ${totalQuestions}`);
    $stepPercent.text(`Step ${stepNumber}/${totalQuestions}`);
    $progressFill.css("width", `${progressPct}%`);
    $questionText.text(questions[index].question);

    // Restore saved answer if user navigates back/forth
    $answerInput.val(savedAnswers[index]);

    // Clear previous validation states cleanly
    validator.resetForm();
    $answerInput.removeClass("error valid");
    $(".error-slot").empty();

    // Toggle Previous button
    if (index > 0) {
      $prevBtn.show();
    } else {
      $prevBtn.hide();
    }

    // Toggle Next vs Submit button
    if (index === totalQuestions - 1) {
      $nextBtn.hide();
      $submitBtn.show();
    } else {
      $submitBtn.hide();
      $nextBtn.show();
    }
  }

  // Next Button Click -> Validate current answer & go to next question
  $nextBtn.on("click", function () {
    if ($answerInput.valid()) {
      savedAnswers[currentIndex] = $answerInput.val().trim();
      if (currentIndex < totalQuestions - 1) {
        currentIndex++;
        renderQuestion(currentIndex);
        $answerInput.focus();
      }
    }
  });

  // Previous Button Click -> Save current draft & go back without blocking
  $prevBtn.on("click", function () {
    savedAnswers[currentIndex] = $answerInput.val().trim();
    if (currentIndex > 0) {
      currentIndex--;
      renderQuestion(currentIndex);
      $answerInput.focus();
    }
  });

  // Close Confirmation Modal
  $("#closeModalBtn, #successModal").on("click", function (e) {
    if (e.target === this) {
      $("#successModal").fadeOut(180);
    }
  });

  // Always start from Question 1 (index 0)
  renderQuestion(0);
});