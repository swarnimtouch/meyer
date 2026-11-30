$(document).ready(function () {
  // State -> City Dataset
  const stateCityData = {
    "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Gandhinagar"],
    "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Thane", "Aurangabad"],
    "Delhi": ["New Delhi", "North Delhi", "South Delhi", "Dwarka", "Rohini"],
    "Karnataka": ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi", "Belagavi"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem"],
    "Rajasthan": ["Jaipur", "Udaipur", "Jodhpur", "Kota", "Ajmer"],
    "Madhya Pradesh": ["Indore", "Bhopal", "Jabalpur", "Gwalior", "Ujjain"],
    "Uttar Pradesh": ["Lucknow", "Noida", "Ghaziabad", "Kanpur", "Varanasi", "Agra"],
    "West Bengal": ["Kolkata", "Howrah", "Siliguri", "Durgapur", "Asansol"],
    "Telangana": ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar"]
  };

  const $stateSelect = $("#state");
  const $citySelect = $("#city");

  // Populate States alphabetically
  Object.keys(stateCityData)
    .sort()
    .forEach(function (stateName) {
      $stateSelect.append(`<option value="${stateName}">${stateName}</option>`);
    });

  // Handle State Change -> Populate Cities
  $stateSelect.on("change", function () {
    const selectedState = $(this).val();
    $citySelect.empty().append('<option value="">Select City</option>');

    if (selectedState && stateCityData[selectedState]) {
      stateCityData[selectedState].forEach(function (cityName) {
        $citySelect.append(`<option value="${cityName}">${cityName}</option>`);
      });
      $citySelect.prop("disabled", false);
    } else {
      $citySelect.prop("disabled", true);
    }

    if ($("#doctorRegisterForm").data("validator")) {
      $citySelect.valid();
    }
  });

  // Allow only digits in Mobile Number field
  $("#mobile_number").on("input", function () {
    this.value = this.value.replace(/[^0-9]/g, "");
  });

  // Custom jQuery Validator Rules
  $.validator.addMethod(
    "doctorNameRule",
    function (value, element) {
      return this.optional(element) || /^[a-zA-Z.\s]+$/.test(value.trim());
    },
    "Enter valid name (letters & dots only)"
  );

  $.validator.addMethod(
    "indianMobile",
    function (value, element) {
      return this.optional(element) || /^[6-9]\d{9}$/.test(value.trim());
    },
    "Enter valid 10-digit mobile number"
  );

  $.validator.addMethod(
    "degreeRule",
    function (value, element) {
      return this.optional(element) || /^[a-zA-Z.,()\s/-]+$/.test(value.trim());
    },
    "Enter valid medical degree"
  );

  // Initialize jQuery Validation Plugin
  $("#doctorRegisterForm").validate({
    rules: {
      doctor_name: {
        required: true,
        minlength: 3,
        doctorNameRule: true
      },
      degree: {
        required: true,
        minlength: 2,
        degreeRule: true
      },
      mobile_number: {
        required: true,
        indianMobile: true
      },
      doctor_email: {
        required: true,
        email: true
      },
      state: {
        required: true
      },
      city: {
        required: true
      }
    },
    messages: {
      doctor_name: {
        required: "Doctor name is required",
        minlength: "Minimum 3 characters required"
      },
      degree: {
        required: "Degree is required",
        minlength: "Enter valid degree"
      },
      mobile_number: {
        required: "Mobile number is required"
      },
      doctor_email: {
        required: "Email ID is required",
        email: "Enter a valid email address"
      },
      state: {
        required: "Please select a state"
      },
      city: {
        required: "Please select a city"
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
    submitHandler: function (form) {
      const doctorData = {
        doctor_name: $("#doctor_name").val().trim(),
        degree: $("#degree").val().trim(),
        mobile_number: $("#mobile_number").val().trim(),
        doctor_email: $("#doctor_email").val().trim(),
        state: $("#state").val(),
        city: $("#city").val()
      };

      // Doctor details save karein taaki case.html par bhi use kar sakein
      sessionStorage.setItem("registeredDoctor", JSON.stringify(doctorData));

      // Seedha case.html page par redirect karein
      window.location.href = "case.html";
      return false;
    }
  });

  // Close Confirmation Modal
  $("#closeModalBtn, #successModal").on("click", function (e) {
    if (e.target === this) {
      $("#successModal").fadeOut(180);
    }
  });
});