/**
 * CLON Technology — Pure Logic Core
 * Shared by the browser (window.ClonCore) and unit tests (Node/ES modules).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ClonCore = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var OFFICIAL_EMAIL = 'mikfahtech@gmail.com';
  var OFFICIAL_WHATSAPP_NUMBER = '2349069384731';

  /**
   * Filter projects by category key.
   * Supported keys: 'all', 'client', 'company', 'experimental'
   */
  function filterProjectsByCategory(projects, category) {
    if (!Array.isArray(projects)) return [];
    if (!category || category === 'all') return projects.slice();
    return projects.filter(function (project) {
      return project.categoryKey === category;
    });
  }

  /**
   * Validate contact enquiry fields.
   * Returns { valid: boolean, errors: Record<string, string> }.
   */
  function validateEnquiryForm(data) {
    var input = data || {};
    var errors = {};

    var fullName = String(input.fullName || '').trim();
    var email = String(input.email || '').trim();
    var phone = String(input.phone || '').trim();
    var service = String(input.service || '').trim();
    var description = String(input.description || '').trim();

    if (fullName.length < 2) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (phone.length > 0) {
      var digitsOnly = phone.replace(/[^\d]/g, '');
      if (digitsOnly.length < 7 || digitsOnly.length > 15) {
        errors.phone = 'Please enter a valid phone number or leave it blank.';
      }
    }

    if (!service) {
      errors.service = 'Please select the service you are enquiring about.';
    }

    if (description.length < 15) {
      errors.description = 'Please describe your project briefly (at least 15 characters).';
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors: errors
    };
  }

  /**
   * Build plain-text summary of a validated enquiry for email/WhatsApp dispatch.
   */
  function formatEnquiryMessage(data) {
    var lines = [
      'Hello MIKFAH TECH,',
      '',
      'I would like to discuss a project:',
      '- Name: ' + String(data.fullName || '').trim(),
      '- Email: ' + String(data.email || '').trim()
    ];

    var phone = String(data.phone || '').trim();
    if (phone) {
      lines.push('- Phone: ' + phone);
    }

    var organisation = String(data.organisation || '').trim();
    if (organisation) {
      lines.push('- Organisation: ' + organisation);
    }

    lines.push('- Service Required: ' + String(data.service || '').trim());
    lines.push('');
    lines.push('Project Description:');
    lines.push(String(data.description || '').trim());

    return lines.join('\n');
  }

  /**
   * Generate clickable mailto URL for the official CLON email.
   */
  function buildMailtoLink(data) {
    var subject = 'Project Enquiry: ' + String(data.service || 'General').trim() + ' — ' + String(data.fullName || '').trim();
    var body = formatEnquiryMessage(data);
    return 'mailto:' + OFFICIAL_EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  }

  /**
   * Generate clickable WhatsApp URL for the official CLON number.
   */
  function buildWhatsAppLink(data) {
    var message = formatEnquiryMessage(data);
    return 'https://wa.me/' + OFFICIAL_WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  return {
    OFFICIAL_EMAIL: OFFICIAL_EMAIL,
    OFFICIAL_WHATSAPP_NUMBER: OFFICIAL_WHATSAPP_NUMBER,
    filterProjectsByCategory: filterProjectsByCategory,
    validateEnquiryForm: validateEnquiryForm,
    formatEnquiryMessage: formatEnquiryMessage,
    buildMailtoLink: buildMailtoLink,
    buildWhatsAppLink: buildWhatsAppLink
  };
}));
